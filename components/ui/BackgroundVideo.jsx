"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Lazy, low-priority background video with poster fallback + dark overlay.
 * - Won't autoplay until visible (IntersectionObserver) → saves data + battery.
 * - Falls back to poster image if video fails.
 * - Always renders behind content; pointer-events disabled.
 */
export default function BackgroundVideo({
  src,
  poster,
  overlay = "linear-gradient(to bottom, rgba(5,6,10,0.55), rgba(5,6,10,0.85))",
  className = "",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {!failed && visible && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          onError={() => setFailed(true)}
        />
      )}
      {(failed || !visible) && poster && (
        <img
          src={poster}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div
        className="absolute inset-0"
        style={{ background: overlay }}
      />
    </div>
  );
}
