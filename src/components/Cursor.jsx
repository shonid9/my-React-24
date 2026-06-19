import { useEffect, useRef, useState } from "react";
import "./Cursor.css";

/* Trailing dot + ring cursor. Grows + labels on interactive elements
   carrying a [data-cursor] attribute. Desktop / fine-pointer only. */
export default function Cursor() {
  const ring = useRef(null);
  const dot = useRef(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.body.classList.add("has-cursor");

    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const ringPos = { ...pos };
    let raf;

    const move = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      }
    };

    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;
      if (ring.current) {
        ring.current.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const over = (e) => {
      const t = e.target.closest("[data-cursor], a, button");
      if (t) {
        setActive(true);
        setLabel(t.getAttribute("data-cursor") || "");
      }
    };
    const out = (e) => {
      const t = e.target.closest("[data-cursor], a, button");
      if (t) {
        setActive(false);
        setLabel("");
      }
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div
        ref={ring}
        className={`cursor-ring ${active ? "is-active" : ""} ${label ? "has-label" : ""}`}
      >
        <span className="cursor-label">{label}</span>
      </div>
    </>
  );
}
