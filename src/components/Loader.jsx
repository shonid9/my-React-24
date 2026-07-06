import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./Loader.css";

/* Opening sequence: a counter races to 100 while the word-stack
   assembles, then five panels wipe upward to reveal the site. */
export default function Loader({ onDone }) {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const dur = 2100;
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setOpen(false), 380); // trigger curtain wipe
        setTimeout(() => onDone?.(), 1500); // unmount after wipe done
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  const words = ["THE", "ONLY", "SURVIVOR"];

  return (
    <div className={`loader ${open ? "" : "loader--out"}`}>
      <motion.div
        className="loader__inner"
        animate={{ opacity: open ? 1 : 0, y: open ? 0 : -30 }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="loader__stack">
          {words.map((w, i) => (
            <span className="mask-line" key={w}>
              <motion.span
                className="loader__word display"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {w}
                {i === 2 && <em className="loader__dot" />}
              </motion.span>
            </span>
          ))}
        </div>

        <div className="loader__meta">
          <span className="loader__tag eyebrow">TOS — Est. survival</span>
          <span className="loader__count">{String(count).padStart(3, "0")}</span>
        </div>

        <div className="loader__bar">
          <span className="loader__fill" style={{ transform: `scaleX(${count / 100})` }} />
        </div>
      </motion.div>

      <div className="loader__curtains" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="loader__panel"
            style={{ transitionDelay: `${i * 0.07}s` }}
          />
        ))}
      </div>
    </div>
  );
}
