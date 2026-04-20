const mongoose = require("mongoose");//We are importing Mongoose, which is the library that allows our Node.js code to talk to the MongoDB database.

// ============================================================
//  MODEL LAYER — User.js
//  Defines the shape of a user document stored in MongoDB.
//  Used exclusively by the Gamification Engine (leaderboard).
//  Does NOT affect or interact with the Workout model.
// ============================================================

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email:    { type: String, required: true, unique: true, trim: true },
  points:   { type: Number, default: 0 },//We set it to 0 here, and our logic bumps them to 100 once they complete their profile.
});

const User = mongoose.model("User", userSchema);//tells MongoDB to create a collection (like a folder) called "Users" where all these documents will be saved.

module.exports = User;
