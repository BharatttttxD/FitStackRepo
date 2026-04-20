/* Yaha hum MongoDB and Cloudinary se connect karrhe hain */
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'middlewares', '.env') });

// sabse pehle yaha jo files important hain vo import kar rhe hain taaki work sahi kare
const connectDB = require('./config/db');
const galleryRoutes = require('./routes/galleryRoutes');

const app = express();

// 2. MIDDLEWARE (These are like translators that help the server understand JSON data and talk to the frontend)
app.use(cors()); 
app.use(express.json()); 

// 3. DATABASE CONNECTION (Connecting the server securely to the MongoDB database using the secret URL)
// Humne connection logic config/db.js mein move kiya hai
connectDB();

// 4. API ROUTES (These are the specific web addresses the frontend targets to ask for or send data)
// --- Gym Gallery Logic (For managing progress photos) ---
app.use('/api/gallery', galleryRoutes);

// Simple Test Route: Check if the server woke up successfully
app.get('/', (req, res) => {
    res.send('FitStack Backend is Running and Connected to MongoDB!');
});

// 5. START SERVER (Officially turns on the engine listening closely on port 5000)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is flying on http://localhost:${PORT}`);
});
