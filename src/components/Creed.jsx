import { useState } from "react";
import { motion } from "framer-motion";
import { CREED } from "../data/content.js";
import "./Creed.css";

const reveal = {
  hidden: { y: 60, opacity: 0 },
  show: (i) => ({
    y: 0,
    opacity: 1,
    transition: { delay: i * 0.06, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Creed() {
  const [active, setActive] = useState(0);

  return (
    <section className="creed section" id="creed">
      <div className="container creed__grid">
        <div className="creed__head">
          <span className="eyebrow">[ The Creed ]</span>
          <h2 className="creed__title display">
            Who it's <span className="signal">for</span>
          </h2>
          <p className="creed__note">
            Four lines. If even one of them is you — then TOS was cut for your back.
          </p>
        </div>

        <ul className="creed__list">
          {CREED.map((c, i) => (
            <motion.li
              key={c.n}
              className={`creed__row ${active === i ? "is-active" : ""}`}
              onMouseEnter={() => setActive(i)}
              variants={reveal}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-12%" }}
              data-cursor=""
            >
              <span className="creed__n">{c.n}</span>
              <div className="creed__body">
                <h3 className="creed__row-title">{c.title}</h3>
                <p className="creed__row-line">{c.line}</p>
              </div>
              <span className="creed__plus">↗</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
