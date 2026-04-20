import React, { useEffect, useState } from "react"; // Imports React hooks for state and lifecycle
import "./leaderboard.css"; // Imports the CSS file for neon-themed styling

// ============================================================
//  LEADERBOARD — FitStack Gamification Engine
// ============================================================

function Leaderboard() {
  // Define states to store data, loading status, and any errors
  const [users, setUsers]       = useState([]); 
  const [loading, setLoading]   = useState(true); 
  const [error, setError]       = useState(null); 

  // useEffect runs the fetch function immediately when the page loads
  useEffect(() => {
    fetch("http://localhost:5000/api/leaderboard") // Hits the API route we created
      .then((res) => {
        if (!res.ok) throw new Error("Failed to reach server"); // Error check for server
        return res.json(); // Converts database data to JSON format
      })
      .then((data) => {
        setUsers(data); // Stores the user list in the 'users' state
        setLoading(false); // Turns off the loading spinner
      })
      .catch((err) => {
        console.error("Leaderboard fetch error:", err); // Logs error to console
        setError("Could not load leaderboard. Is the server running?"); // Sets error message
        setLoading(false); // Stops the loading state
      });
  }, []); // Empty array ensures this only runs once on mount

  // Helper function to show medals for Top 3 and numbers for others
  const rankEmoji = (i) => {
    if (i === 0) return "🥇"; // Gold medal for Rank 1
    if (i === 1) return "🥈"; // Silver medal for Rank 2
    if (i === 2) return "🥉"; // Bronze medal for Rank 3
    return `#${i + 1}`; // Regular rank number for the rest
  };

  // Helper to add specific CSS classes for the top 3 winners
  const rankClass = (i) => {
    if (i === 0) return "rank-1"; // Class for 1st place styling
    if (i === 1) return "rank-2"; // Class for 2nd place styling
    if (i === 2) return "rank-3"; // Class for 3rd place styling
    return ""; // No extra class for others
  };

  // Takes the first letter of username to create a dynamic avatar
  const avatarLetter = (name) => (name ? name[0].toUpperCase() : "?");

  return (
    <div className="lb-page">
      {/* Background decorative glow elements */}
      <div className="lb-blob lb-blob-1" />
      <div className="lb-blob lb-blob-2" />

      {/* Page Header Section */}
      <header className="lb-header">
        <div className="lb-badge">GAMIFICATION ENGINE v1.0</div>
        <h1 className="lb-title">
          LEADER<span>BOARD</span>
        </h1>
        <p className="lb-subtitle">RANKED BY TOTAL ACTIVITY POINTS</p>
      </header>

      {/* Main Container for the list */}
      <div className="lb-board">
        {/* Shows spinner and text while data is being fetched */}
        {loading && (
          <div className="lb-loading">
            <div className="lb-spinner" />
            SYNCING RANKINGS...
          </div>
        )}

        {/* Displays error message if the backend fetch fails */}
        {error && (
          <div className="lb-empty">
            <span className="lb-empty-icon">⚡</span>
            {error}
          </div>
        )}

        {/* Shows message if the database collection is empty */}
        {!loading && !error && users.length === 0 && (
          <div className="lb-empty">
            <span className="lb-empty-icon">🏆</span>
            NO PARTICIPANTS YET — BE THE FIRST TO EARN POINTS
          </div>
        )}

        {/* Loop through users array to create a card for each person */}
        {!loading &&
          !error &&
          users.map((user, index) => (
            <div
              key={user.username} // Unique key for React list rendering
              className={`lb-card ${rankClass(index)}`} // Dynamic classes for winners
            >
              {/* Left side of card: Rank, Avatar, and Names */}
              <div className="lb-left">
                <div className="lb-rank">{rankEmoji(index)}</div> {/* Shows medal/rank */}

                <div className="lb-avatar">{avatarLetter(user.username)}</div> {/* Shows initial */}

                <div className="lb-name-block">
                  <span className="lb-username">{user.username}</span> {/* Live data from DB */}
                  <span className="lb-email">{user.email}</span> {/* Live email from DB */}
                </div>
              </div>

              {/* Right side of card: Points display */}
              <div className="lb-right">
                <span className="lb-points">
                  {user.points.toLocaleString()} {/* Formats number (e.g., 1,000) */}
                </span>
                <span className="lb-pts-label">PTS</span>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Leaderboard; // Exports the component for use in App.js