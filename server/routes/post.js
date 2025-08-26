const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/auth'); // Import middleware to verify token

const Post = require('../models/Post');

// @route Get api/posts
// @desc  Get all posts
// @access Private
router.get('/', verifyToken, async (req, res) => {
    try {
        const posts = await Post.find({user: req.userId}).populate('user',[
            'username'
        ]);
        res.json({ success: true, posts });
    } catch (err) {
        console.error(err.message);
        res.status(500).send({success: false, message: 'Server error'});
    }
});



// @route Post api/posts
// @desc  Create a post
// @access Private
router.post('/', verifyToken,async (req, res) => {
    const { title, description, url, status  } = req.body;

    // Check if all required fields are provided
    if(!title){
        return res.status(400).json({ msg: 'Title is required' });
    }
    try {
        const newPost = new Post({
            title,
            description,
            url:(url && url.startsWith('http://')) ? url : `http://${url}`,
            status:status || 'To learn',
            user: req.userId // Assuming req.user is set by the verifyToken middleware
        });

        await newPost.save();
        res.json({success: true, message: 'Post created successfully', post: newPost});
        
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route Put api/posts
// @desc  Update a post
// @access Private
router.put('/:id', verifyToken, async (req, res) => {
    const { title, description, url, status } = req.body;

    // Check if all required fields are provided
    if(!title){
        return res
        .status(400)
        .json({ msg: 'Title is required' });
    }

    try {
        let updatePost = {
            title,
            description: description || '',
            url: url
                ? url.startsWith('http://') || url.startsWith('https://')
                    ? url
                    : `http://${url}`
                : '',
            status: status || 'To learn'

        };
        const postUpdateCondition = { _id: req.params.id, user: req.userId };

        updatePost = await Post.findOneAndUpdate(
            postUpdateCondition,
            updatePost,
            { new: true }
        );

        // User not authorized to update post or post not found
        if (!updatePost) {
            return res.status(401).json({ success: false, message: 'Post not found or user not authorized' });
        }
        res.json({ success: true, message: 'Post updated successfully', post: updatePost });
        
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});


// @route DELETE api/posts/:id
// @desc  Delete a post
// @access Private
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const postDeleteCondition = { _id: req.params.id, user: req.userId };
    const deletedPost = await Post.findOneAndDelete(postDeleteCondition);

    // User not authorized to delete post or post not found
    if (!deletedPost) {
      return res.status(401).json({
        success: false,
        message: 'Post not found or user not authorized'
      });
    }

    res.json({ success: true, message: 'Deleted successfully!', post: deletedPost });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});




module.exports = router;