import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="topnav">
      <div className="container nav-inner">
        <Link to="/" className="nav-brand">
          <span className="nav-brand-icon">M</span>
          <span>MediT</span>
        </Link>
        <div className="nav-links">
          <a href="/#features">Recursos</a>
          <a href="/#techniques">Respiração</a>
          <a href="/#download">Download</a>
        </div>
      </div>
    </nav>
  );
}
