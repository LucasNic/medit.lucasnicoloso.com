import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Techniques from "./components/Techniques";
import Download from "./components/Download";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <Techniques />
        <Download />
      </main>
      <Footer />
    </>
  );
}
