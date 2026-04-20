const mongoose = require('mongoose');

// 3. DATABASE CONNECTION (Connecting the server securely to the MongoDB database using the secret URL)
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB Atlas: FitStack-Cluster');
    } catch (err) {
        console.error('❌ MongoDB Connection Error:', err);
        process.exit(1);
    }
};

module.exports = connectDB;
