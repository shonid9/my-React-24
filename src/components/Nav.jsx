import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND } from "../data/content.js";
import "./Nav.css";

const LINKS = [
  { label: "Manifesto", href: "#manifesto" },
  { label: "Creed", href: "#creed" },
  { label: "Collection", href: "#collection" },
  { label: "Join", href: "#join" },
];

function scrollTo(href) {
  const el = document.querySelector(href);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: 0 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // hide bar on scroll-down, show on scroll-up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 240 && !open);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  const go = (href) => {
    setOpen(false);
    setTimeout(() => scrollTo(href), open ? 650 : 0);
  };

  return (
    <>
      <header className={`nav ${hidden ? "nav--hidden" : ""}`}>
        <button className="nav__brand" onClick={() => go("#top")} data-cursor="top">
          <span className="nav__mark">{BRAND.short}</span>
          <span className="nav__sub">{BRAND.meaning}</span>
        </button>

        <nav className="nav__links">
          {LINKS.map((l) => (
            <button key={l.href} onClick={() => go(l.href)} className="nav__link">
              {l.label}
            </button>
          ))}
        </nav>

        <button
          className={`nav__toggle ${open ? "is-open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
          data-cursor={open ? "close" : "menu"}
        >
          <span />
          <span />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="menu__inner">
              <ul className="menu__list">
                {LINKS.map((l, i) => (
                  <li key={l.href} className="mask-line">
                    <motion.button
                      className="menu__item display"
                      onClick={() => go(l.href)}
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "110%" }}
                      transition={{ delay: 0.2 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      data-cursor="go"
                    >
                      <span className="menu__index">0{i + 1}</span>
                      {l.label}
                    </motion.button>
                  </li>
                ))}
              </ul>
              <div className="menu__foot">
                <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="menu__ig">
                  Instagram ↗
                </a>
                <span className="eyebrow">The Only Survivor — {new Date().getFullYear()}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
