import { useRef } from "react";
import { motion } from "framer-motion";
import { PIECES, BRAND } from "../data/content.js";
import "./Collection.css";

function Card({ piece, i }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${py * -8}deg`);
    el.style.setProperty("--ry", `${px * 10}deg`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <motion.article
      className="piece"
      initial={{ y: 70, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        ref={ref}
        className="piece__frame"
        style={{ "--tone": piece.tone }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-cursor="view"
      >
        {piece.img ? (
          <img className="piece__img" src={piece.img} alt={piece.name} loading="lazy" />
        ) : (
          <div className="piece__art">
            <span className="piece__art-mark display">{BRAND.short}</span>
            <span className="piece__art-name display">{piece.name.split(" ")[0]}</span>
            <span className="piece__art-id">{piece.id.toUpperCase()}</span>
          </div>
        )}
        <span className="piece__tag">{piece.tag}</span>
        <span className="piece__price">{piece.price}</span>
      </div>
      <div className="piece__meta">
        <h3 className="piece__name">{piece.name}</h3>
        <span className="piece__cta">Add ↗</span>
      </div>
    </motion.article>
  );
}

export default function Collection() {
  return (
    <section className="collection section" id="collection">
      <div className="container">
        <header className="collection__head">
          <div>
            <span className="eyebrow">[ Drop 001 — Survival ]</span>
            <h2 className="collection__title display">
              The <span className="signal">Collection</span>
            </h2>
          </div>
          <p className="collection__intro">
            Heavyweight, raw-built, made to outlast. Every piece carries the same
            promise stitched inside the collar — you got out, you don't go back.
          </p>
        </header>

        <div className="collection__grid">
          {PIECES.map((p, i) => (
            <Card key={p.id} piece={p} i={i} />
          ))}
        </div>

        <div className="collection__foot">
          <span className="eyebrow">Sizes XS — XXL / Worldwide</span>
          <a className="btn btn--signal" href={BRAND.instagram} target="_blank" rel="noreferrer" data-cursor="shop">
            Shop the drop
          </a>
        </div>
      </div>
    </section>
  );
}
