import { useState, useEffect } from "react";
import { useLenis } from "./hooks/useLenis.js";
import Loader from "./components/Loader.jsx";
import Cursor from "./components/Cursor.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Manifesto from "./components/Manifesto.jsx";
import Creed from "./components/Creed.jsx";
import Collection from "./components/Collection.jsx";
import Stats from "./components/Stats.jsx";
import Join from "./components/Join.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  useLenis(loaded);

  // lock scroll while the loader runs
  useEffect(() => {
    document.body.style.overflow = loaded ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loaded]);

  return (
    <>
      <div className="grain" aria-hidden />
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Creed />
        <Marquee reverse />
        <Collection />
        <Stats />
        <Join />
      </main>
      <Footer />
    </>
  );
}
