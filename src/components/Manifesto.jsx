import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MANIFESTO } from "../data/content.js";
import "./Manifesto.css";

/* Long-form creed where each word brightens as it scrolls through
   the viewport — a reading-pace reveal. */
export default function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.35"],
  });

  const words = MANIFESTO.join(" \n ").split(" ");
  const total = words.length;

  return (
    <section className="manifesto section" id="manifesto" ref={ref}>
      <div className="container">
        <span className="manifesto__label eyebrow">[ Manifesto ]</span>
        <p className="manifesto__text">
          {words.map((w, i) => {
            if (w === "\n") return <br key={i} />;
            const start = i / total;
            const end = start + 1 / total;
            return <Word key={i} progress={scrollYProgress} range={[start, end]} word={w} />;
          })}
        </p>
      </div>
    </section>
  );
}

function Word({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const isSignal = /survi/i.test(word);
  return (
    <span className="manifesto__word">
      <motion.span style={{ opacity }} className={isSignal ? "signal" : ""}>
        {word}
      </motion.span>{" "}
    </span>
  );
}
