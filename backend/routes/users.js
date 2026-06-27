const express = require('express');
const router = express.Router();
const { getProfile, getUserById, updateProfile, searchUsers, toggleFollow } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { uploadProfile } = require('../config/cloudinary');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, uploadProfile.single('profileImage'), updateProfile);
router.get('/search', protect, searchUsers);
router.get('/:id', protect, getUserById);
router.post('/:id/follow', protect, toggleFollow);

module.exports = router;
