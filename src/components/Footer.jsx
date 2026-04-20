import "../styles/Footer.css";

const LINKS = ["HOME", "E-STORE", "LEADERBOARD", "BLOGS"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <p className="footer__brand-name">Fit<span>Stack</span></p>
          <p className="footer__brand-sub">Your Complete Fitness Ecosystem</p>
        </div>

        <nav className="footer__links">
          {LINKS.map((l) => (
            <a key={l} href="#" className="footer__link">{l}</a>
          ))}
        </nav>

        <p className="footer__copy">© {new Date().getFullYear()} FitStack. All rights reserved.</p>
      </div>
    </footer>
  );
}
