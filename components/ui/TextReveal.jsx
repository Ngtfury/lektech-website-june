"use client";
import { useMemo } from "react";
import { motion } from "framer-motion";

/**
 * Word-by-word reveal. Pass children as plain string; preserves spacing.
 * Use `as` to render different tags. Supports inline highlight via `highlight` substring.
 */
export default function TextReveal({
  children,
  as: Tag = "span",
  className = "",
  delay = 0,
  stagger = 0.05,
}) {
  const words = String(children).split(" ");
  const MotionTag = useMemo(
    () => (motion.create ? motion.create(Tag) : motion(Tag)),
    [Tag]
  );

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-baseline">
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              show: {
                y: "0%",
                opacity: 1,
                transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] },
              },
            }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
