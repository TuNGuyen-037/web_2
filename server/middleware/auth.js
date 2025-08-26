const jwt = require('jsonwebtoken');



const verifyToken = (req, res, next) => {
    const authHeader = req.header('Authorization');
    const token = authHeader && authHeader.split(' ')[1]; // Lấy token từ header Authorization

    if (!token) {
        return res.status(401).json({ success: false, msg: 'No token, authorization denied' });
    }
    try{
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET); // Giải mã token bằng secret key

        req.userId = decoded.userId; // Lưu thông tin id người dùng vào req.userID
        next(); // Tiếp tục xử lý request
    } catch (err) {
    console.error(err.message);
    return res.status(403).json({ success: false, msg: 'Invalid token' });
    }
}

module.exports = verifyToken; // Xuất middleware verifyToken để sử dụng trong các route khác