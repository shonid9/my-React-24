import { useState } from "react";
import { motion } from "framer-motion";
import { BRAND } from "../data/content.js";
import "./Join.css";

export default function Join() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return;
    // Front-end only: wire this to your list provider / backend.
    setSent(true);
  };

  return (
    <section className="join section" id="join">
      <div className="container join__box">
        <span className="join__bg display" aria-hidden>SURVIVE</span>

        <div className="join__content">
          <span className="eyebrow">[ Enlist ]</span>
          <h2 className="join__title display">
            Join the <span className="signal">survivors</span>
          </h2>
          <p className="join__copy">
            First access to every drop. No noise, no flock. Just the signal —
            when the next chapter releases, you'll be first to wear it.
          </p>

          {sent ? (
            <motion.p
              className="join__done"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              You're in. Welcome to the few. ✷
            </motion.p>
          ) : (
            <form className="join__form" onSubmit={submit}>
              <input
                type="email"
                className="join__input"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
                required
              />
              <button className="join__submit" type="submit" data-cursor="send">
                Enlist →
              </button>
            </form>
          )}

          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noreferrer"
            className="join__ig"
            data-cursor="follow"
          >
            Or follow the movement on Instagram ↗
          </a>
        </div>
      </div>
    </section>
  );
}
