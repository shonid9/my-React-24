import { motion } from "framer-motion";
import { STATS } from "../data/content.js";
import "./Stats.css";

export default function Stats() {
  return (
    <section className="stats section">
      <div className="container stats__grid">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            className="stats__cell"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="stats__value display">{s.value}</span>
            <span className="stats__label eyebrow">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
