import { MARQUEE } from "../data/content.js";
import "./Marquee.css";

/* Infinite hazard-tape marquee. Direction can be flipped per instance. */
export default function Marquee({ reverse = false }) {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-hidden>
      <div className={`marquee__track ${reverse ? "marquee__track--rev" : ""}`}>
        {[0, 1].map((dup) => (
          <div className="marquee__group" key={dup}>
            {row.map((m, i) => (
              <span className="marquee__item" key={dup + "-" + i}>
                {m}
                <span className="marquee__star">✷</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
