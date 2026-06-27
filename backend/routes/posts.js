const express = require('express');
const router = express.Router();
const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  toggleLike,
  getUserPosts,
} = require('../controllers/postController');
const { protect } = require('../middleware/auth');
const { uploadPost } = require('../config/cloudinary');

router.post('/', protect, uploadPost.single('image'), createPost);
router.get('/', protect, getPosts);
router.get('/user/:userId', protect, getUserPosts);
router.get('/:id', protect, getPostById);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);
router.post('/:id/like', protect, toggleLike);

module.exports = router;
