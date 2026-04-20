const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
require('dotenv').config();

// fir Cloudinary se connect karinge apni keys daal kar
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// fir jaha user ki photos save hogi vo folder setup karinge hum 
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'fitstack_gallery', // This tells Cloudinary to keep everything organized in a 'fitstack_gallery' folder
    allowed_formats: ['jpg', 'png', 'jpeg'],
  },
});

const upload = multer({ storage: storage });

module.exports = upload;
