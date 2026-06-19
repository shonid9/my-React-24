import { useState, useEffect } from "react";
import { BRAND } from "../data/content.js";
import "./Footer.css";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Asia/Jerusalem",
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="footer section">
      <div className="container">
        <div className="footer__top">
          <a className="footer__wordmark display" href={BRAND.instagram} target="_blank" rel="noreferrer" data-cursor="follow">
            TO SURVI<span className="signal">V</span>ER
          </a>
        </div>

        <div className="footer__grid">
          <div className="footer__col">
            <span className="eyebrow">The meaning</span>
            <p className="footer__line">{BRAND.meaning}. TOS. Built from the bottom, leading from the front.</p>
          </div>
          <div className="footer__col">
            <span className="eyebrow">Connect</span>
            <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="footer__link">Instagram ↗</a>
            <a href="#join" className="footer__link">Newsletter ↗</a>
            <a href={`mailto:hello@tosurviver.com`} className="footer__link">hello@tosurviver.com</a>
          </div>
          <div className="footer__col">
            <span className="eyebrow">Index</span>
            <a href="#manifesto" className="footer__link">Manifesto</a>
            <a href="#creed" className="footer__link">Creed</a>
            <a href="#collection" className="footer__link">Collection</a>
          </div>
          <div className="footer__col">
            <span className="eyebrow">Tel Aviv — local</span>
            <span className="footer__time">{time}</span>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="eyebrow">© {new Date().getFullYear()} TO SURVIVER — All scars reserved</span>
          <button
            className="footer__back"
            onClick={() => {
              if (window.__lenis) window.__lenis.scrollTo(0);
              else window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            data-cursor="top"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
