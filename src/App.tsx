import { Link } from "react-router-dom";

export default function App() {
  return (
    <main className="landing">
      <h1>MediT</h1>
      <p className="tagline">Find your peace. Mix, breathe, and sleep.</p>

      <div className="features">
        <div className="feature">
          <h3>12-Track Mixer</h3>
          <p>Crossfade, EQ, and volume automation per track.</p>
        </div>
        <div className="feature">
          <h3>Immersive Audio</h3>
          <p>+170 high-quality sounds via global CDN.</p>
        </div>
        <div className="feature">
          <h3>Guided Breathing</h3>
          <p>Neon glow animation and 7 techniques with haptics.</p>
        </div>
      </div>

      {/* CHANGE THIS LINK WHEN APP IS LIVE */}
      <a
        href="#"
        className="btn disabled"
        onClick={(e) => e.preventDefault()}
        aria-disabled="true"
      >
        Available Soon on Google Play
      </a>

      <div className="links">
        <Link to="/privacy">Privacy Policy</Link>
        <Link to="/terms">Terms of Use</Link>
      </div>
    </main>
  );
}
