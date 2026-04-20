import "../styles/Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <div className="navbar__icon">🥗</div>
        <div>
          <p className="navbar__name">Diet<span>Chart</span></p>
          <p className="navbar__tagline">AI-Powered Personalized Nutrition</p>
        </div>
      </div>

      <div className="navbar__right">
        <span className="navbar__badge">
          <span className="navbar__badge-dot" />
          <span className="navbar__badge-text">Gemini AI</span>
        </span>
        <span className="navbar__powered">🇮🇳 Indian Diet Plans</span>
      </div>
    </header>
  );
}
