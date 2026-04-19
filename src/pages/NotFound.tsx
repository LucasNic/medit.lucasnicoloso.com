import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="landing">
      <h1>404</h1>
      <p className="tagline">This page could not be found.</p>
      <Link to="/" className="btn">Back to home</Link>
    </main>
  );
}
