const express = require('express');
const router = express.Router();
const argon2 = require('argon2');
const jwt = require('jsonwebtoken');
const verifyToken = require ('../middleware/auth')

const User = require('../models/User');

// @route Get api/auth
// @desh check if user is logged in
// @account public
router.get('/',verifyToken, async(req,res)=>{
  try{
    const user = await User.findById(req.userId).select('-password')
    if(!user){
      return res.status(400).json({success:false,message:'User not found'})
    }
    res.json({success:true,user})

  }catch(err){
    console.log(err);
    res
      .status(500)
      .json({ success: false, message: 'Internal server error' });
  }
})





// @route   POST /api/auth/register
// @desc    Register user
// @access  Public
router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ success: false, message: 'Missing username and password' });
  }

  try {
    // Kiểm tra xem username đã tồn tại chưa
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: 'Username already exists' });
    }

    // Mã hóa mật khẩu
    const hashedPassword = await argon2.hash(password);
    const newUser = new User({ username, password: hashedPassword });
    await newUser.save();

    // Tạo access token
    const accessToken = jwt.sign(
      { userId: newUser._id },
      process.env.ACCESS_TOKEN_SECRET
    );

    // Gửi phản hồi
    res.json({
      success: true,
      message: 'User registered successfully',
      accessToken
    });
  } catch (error) {
    console.error('Register error:', error.message);
    return res
      .status(500)
      .json({ success: false, message: 'Internal server error' });
  }
});



// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ success: false, message: 'Missing username and password' });
  }

  try {
    // Kiểm tra user tồn tại
    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid username and password' });
    }

    // Kiểm tra mật khẩu
    const passwordValid = await argon2.verify(user.password, password);
    if (!passwordValid) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid username and password' });
    }

    // Đăng nhập thành công → tạo access token
    const accessToken = jwt.sign(
      { userId: user._id },
      process.env.ACCESS_TOKEN_SECRET
    );

    return res.json({
      success: true,
      message: 'User logged in successfully',
      accessToken
    });
  } catch (err) {
    console.error('Login error:', err.message);
    return res
      .status(500)
      .json({ success: false, message: 'Internal server error' });
  }
});





module.exports = router;
