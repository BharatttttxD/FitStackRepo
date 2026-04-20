const Gallery = require('../models/Gallery');

// --- Gym Gallery Logic (For managing progress photos) ---

// Route 1. UPLOAD: Securely save the heavy photo file to Cloudinary and just the text/date to MongoDB
const uploadPhoto = async (req, res) => {
  try {
    const newPhoto = new Gallery({
      imageUrl: req.file.path, // Cloudinary URL
      date: req.body.date      // Date from HTML input
    });
    await newPhoto.save();
    res.status(201).json(newPhoto);
  } catch (err) {
    res.status(500).json({ error: "Upload failed" });
  }
};

// Route 2. GET ALL: Grabs all the photo records from the database and sends them back to the frontend to display
const getGallery = async (req, res) => {
  try {
    const photos = await Gallery.find().sort({ date: -1 }); // Arranges them with the most recent photo first
    res.json(photos);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch gallery" });
  }
};

// Route 3. DELETE: Find the exact photo trace by its unique ID and remove it from the MongoDB database
const deletePhoto = async (req, res) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
};

module.exports = {
  uploadPhoto,
  getGallery,
  deletePhoto
};
