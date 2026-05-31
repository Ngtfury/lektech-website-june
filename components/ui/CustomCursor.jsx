"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Subtle cursor enhancement: a soft glow follower + ring.
 * Disabled on touch devices and when prefers-reduced-motion is set.
 */
export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isTouch = matchMedia("(hover: none)").matches;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduce) return;
    setEnabled(true);

    let mx = 0, my = 0;
    let rx = 0, ry = 0;

    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
    };
    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      requestAnimationFrame(tick);
    };

    const over = (e) => {
      if (!ring.current) return;
      const interactive = e.target?.closest?.(
        'a, button, [role="button"], input, textarea, select, [data-magnetic]'
      );
      ring.current.classList.toggle("is-hot", !!interactive);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dot}
        aria-hidden
        style={{ position: "fixed", top: 0, left: 0, width: 6, height: 6, borderRadius: 999, background: "white", mixBlendMode: "difference", pointerEvents: "none", zIndex: 100 }}
      />
      <div
        ref={ring}
        aria-hidden
        className="lt-cursor-ring"
        style={{ position: "fixed", top: 0, left: 0, width: 36, height: 36, borderRadius: 999, border: "1px solid rgba(255,255,255,0.35)", pointerEvents: "none", zIndex: 100, transition: "width 0.2s ease, height 0.2s ease, background 0.2s ease, border-color 0.2s ease" }}
      />
      <style jsx global>{`
        @media (hover: hover) {
          html, body { cursor: none; }
          a, button, [role="button"], input, textarea, select { cursor: none; }
        }
        .lt-cursor-ring.is-hot {
          width: 56px;
          height: 56px;
          border-color: rgba(168, 85, 247, 0.6);
          background: radial-gradient(closest-side, rgba(168,85,247,0.15), transparent);
        }
      `}</style>
    </>
  );
}
