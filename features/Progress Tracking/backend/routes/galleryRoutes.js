const express = require('express');
const router = express.Router();
const upload = require('../middlewares/uploadMiddleware');
const { uploadPhoto, getGallery, deletePhoto } = require('../controllers/galleryController');

// Route 1. UPLOAD: Securely save the heavy photo file to Cloudinary and just the text/date to MongoDB
router.post('/upload', upload.single('image'), uploadPhoto);

// Route 2. GET ALL: Grabs all the photo records from the database and sends them back to the frontend to display
router.get('/', getGallery);

// Route 3. DELETE: Find the exact photo trace by its unique ID and remove it from the MongoDB database
router.delete('/:id', deletePhoto);

module.exports = router;
