const User = require("../models/User"); // Imports the User blueprint to talk to MongoDB

// Function to add or update user points
const addPoints = async (req, res) => { 
  try {
    // Extracts name and email from frontend; sets 100 points as default
    const { username, email, points = 100 } = req.body;

    // Validation: Stops the code if email is missing
    if (!email) {
      return res.status(400).json({ error: "Email is required to award points" });
    }

    // Finds user by Email and updates them (or creates them if not found)
    const updatedUser = await User.findOneAndUpdate(
      { email: email }, // Search criteria: find the user by their unique email
      {
        $setOnInsert: { username: username || "New User" }, // If user is new, set their name
        $inc: { points: Number(points) },                  // Math: Adds new points to existing total
      },
      { 
        upsert: true,        // "Update + Insert": Creates user if they don't exist yet
        new: true,           // Returns the updated data instead of the old data
        runValidators: true  // Ensures data follows our Model rules (like required fields)
      }
    );

    // Sends success message and the updated user data back to frontend
    res.status(200).json({
      message: `+${points} pts awarded successfully to ${updatedUser.username}`,
      user: {
        username: updatedUser.username,
        email:    updatedUser.email,
        points:   updatedUser.points,
      },
    });
  } catch (err) {
    // Error handling: catches database or server issues
    console.error("Leaderboard addPoints error:", err);
    res.status(500).json({ error: "Failed to award points", details: err.message });
  }
};

// Function to fetch and show the rankings
const getLeaderboard = async (req, res) => {
  try {
    // Fetches all users from the database
    const users = await User.find({})
      .sort({ points: -1 })              // Sorts highest points to the top (Descending)
      .select("username email points -_id"); // Only sends Name, Email, and Points (hides DB ID)
    
    res.json(users); // Sends the sorted list to the Frontend
  } catch (err) {
    // Error handling if database fails to respond
    console.error("Leaderboard getLeaderboard error:", err);
    res.status(500).json({ error: "Failed to retrieve leaderboard" });
  }
};

// Exports the functions so they can be used in the Routes file
module.exports = { addPoints, getLeaderboard };