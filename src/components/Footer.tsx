import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="container footer-inner">
        <span>© {year} MediT · by Lucas Nicoloso</span>
        <div className="footer-links">
          <Link to="/privacy">Privacidade</Link>
          <Link to="/terms">Termos</Link>
          <a href="mailto:support@lucasnicoloso.com">Contato</a>
        </div>
      </div>
    </footer>
  );
}
