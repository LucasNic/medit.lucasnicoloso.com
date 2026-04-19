import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="legal container">
        <h1>404</h1>
        <p>Esta página não foi encontrada.</p>
        <Link to="/" className="btn-outline" style={{ marginTop: 16, display: "inline-flex" }}>
          Voltar ao início
        </Link>
      </main>
      <Footer />
    </>
  );
}
