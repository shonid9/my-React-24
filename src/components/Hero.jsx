import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMagnetic } from "../hooks/useMagnetic.js";
import "./Hero.css";

const RISE = {
  hidden: { y: "115%" },
  show: (i = 0) => ({
    y: "0%",
    transition: { delay: 0.2 + i * 0.09, duration: 1, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scrollBtn = useMagnetic(0.4);

  return (
    <section className="hero section" id="top" ref={ref}>
      <motion.div className="hero__glow" style={{ y: yBg }} aria-hidden />

      <div className="hero__top container">
        <motion.p
          className="hero__intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <span className="eyebrow">TOS — The Only Survivor</span>
          <span className="hero__intro-line">
            A uniform for the ones who made it out — and never went back.
          </span>
        </motion.p>
        <motion.span
          className="hero__coord eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          EST. NOWHERE / BUILT EVERYWHERE
        </motion.span>
      </div>

      <motion.div className="hero__title display" style={{ y: yTitle }}>
        <span className="mask-line">
          <motion.span className="hero__word" variants={RISE} custom={0} initial="hidden" animate="show">
            TO
          </motion.span>
        </span>
        <span className="mask-line">
          <motion.span
            className="hero__word hero__word--out"
            variants={RISE}
            custom={1}
            initial="hidden"
            animate="show"
          >
            SURVI<span className="signal">V</span>ER
          </motion.span>
        </span>
      </motion.div>

      <motion.div className="hero__bottom container" style={{ opacity: fade }}>
        <button ref={scrollBtn} className="hero__scroll" data-cursor="scroll"
          onClick={() => {
            const el = document.querySelector("#manifesto");
            if (window.__lenis) window.__lenis.scrollTo(el);
            else el?.scrollIntoView({ behavior: "smooth" });
          }}>
          <span className="hero__scroll-ring">
            <span className="hero__arrow">↓</span>
          </span>
          <span className="eyebrow">Scroll to enter</span>
        </button>

        <p className="hero__claim">
          Not a brand you wear.<br />
          <span className="signal">Proof you survived.</span>
        </p>
      </motion.div>
    </section>
  );
}
