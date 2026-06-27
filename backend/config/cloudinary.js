const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// Only configure Cloudinary if credentials are present
const hasCloudinary = process.env.CLOUDINARY_CLOUD_NAME &&
                      process.env.CLOUDINARY_API_KEY &&
                      process.env.CLOUDINARY_API_SECRET;

if (hasCloudinary) {
  cloudinary.config({
    cloud_name:  process.env.CLOUDINARY_CLOUD_NAME,
    api_key:     process.env.CLOUDINARY_API_KEY,
    api_secret:  process.env.CLOUDINARY_API_SECRET,
  });
}

// Fallback to disk storage when Cloudinary is not configured
const diskStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename:    (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

const makeStorage = (folder, transform) => {
  if (!hasCloudinary) return diskStorage;
  return new CloudinaryStorage({
    cloudinary,
    params: { folder, allowed_formats: ['jpg', 'jpeg', 'png', 'webp'], transformation: transform },
  });
};

const uploadProfile = multer({
  storage: makeStorage('socialmedia/profiles', [{ width: 400, height: 400, crop: 'fill' }]),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const uploadPost = multer({
  storage: makeStorage('socialmedia/posts', [{ width: 1200, quality: 'auto' }]),
  limits: { fileSize: 10 * 1024 * 1024 },
});

module.exports = { cloudinary, uploadProfile, uploadPost };
