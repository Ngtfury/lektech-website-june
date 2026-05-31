"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Lazy parallax image. Background image translates slower than scroll.
 * Provides a graceful image with overlay + gradient border via wrapper class.
 */
export default function ParallaxImage({
  src,
  alt = "",
  className = "",
  imgClassName = "",
  strength = 80,
  overlay = "linear-gradient(180deg, rgba(5,6,10,0.15), rgba(5,6,10,0.65))",
  children,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.05, 1.1]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ y, scale }}
        className={`absolute inset-0 h-[120%] w-full object-cover ${imgClassName}`}
      />
      <div className="absolute inset-0" style={{ background: overlay }} />
      {children}
    </div>
  );
}
