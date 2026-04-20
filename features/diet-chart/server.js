const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

const DATA_FILE = 'gallery_data.json';

// --- HELPER FUNCTIONS ---
// Read data from the JSON file
const loadData = () => {
    if (!fs.existsSync(DATA_FILE)) return [];
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
};

// Save data to the JSON file
const saveData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// Initial load
let galleryEntries = loadData();

// --- ROUTES ---

// Configure Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage: storage });

// Upload Route
app.post('/upload', upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).send('No file uploaded.');

    const newEntry = {
        id: Date.now(), // Unique ID for easier deletion
        date: req.body.date,
        imageUrl: `http://localhost:5000/uploads/${req.file.filename}`
    };

    galleryEntries.push(newEntry);
    saveData(galleryEntries); // SAVE TO FILE
    res.json(newEntry);
});

// Get Gallery Route
app.get('/gallery', (req, res) => {
    res.json(galleryEntries);
});

// Delete Route
app.delete('/delete', (req, res) => {
    const { imageUrl } = req.body;
    const filename = imageUrl.split('/').pop();
    const filePath = path.join(__dirname, 'uploads', filename);

    fs.unlink(filePath, (err) => {
        // Even if the file is missing, we should clean up the JSON entry
        galleryEntries = galleryEntries.filter(entry => entry.imageUrl !== imageUrl);
        saveData(galleryEntries); // SAVE TO FILE
        
        console.log("Deleted:", filename);
        res.json({ message: "Deleted successfully" });
    });
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));