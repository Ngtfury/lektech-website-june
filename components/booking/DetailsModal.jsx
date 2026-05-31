"use client";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

/**
 * Generic details modal. Receives a normalized shape from any section.
 *
 * data = {
 *   eyebrow?: string,
 *   title: string,
 *   description?: string,
 *   image?: string,
 *   meta?: [{ label, value }],
 *   topics?: string[],     // bullet list
 *   benefits?: string[],   // bullet list with check icon
 *   examples?: string[],   // chip list
 *   price?: string,
 *   priceSuffix?: string,
 *   ctaLabel?: string,
 *   secondaryLabel?: string,
 *   onCta?: () => void,
 * }
 */
export default function DetailsModal({ data }) {
  if (!data) return null;
  const {
    eyebrow,
    title,
    description,
    image,
    meta,
    topics,
    benefits,
    examples,
    price,
    priceSuffix,
    ctaLabel = "Book Now",
    onCta,
  } = data;

  return (
    <div>
      {image && (
        <div className="relative -mx-6 md:-mx-8 -mt-6 md:-mt-8 mb-6 h-48 md:h-56 overflow-hidden">
          <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 to-ink-950" />
        </div>
      )}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h3 className="font-display text-3xl md:text-4xl mt-2 leading-tight">{title}</h3>
      {description && <p className="text-white/70 mt-3 leading-relaxed">{description}</p>}

      {meta?.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-6">
          {meta.map((m) => (
            <div key={m.label} className="glass rounded-xl px-3 py-2.5">
              <p className="eyebrow text-[10px]">{m.label}</p>
              <p className="mt-0.5 text-sm">{m.value}</p>
            </div>
          ))}
        </div>
      )}

      {topics?.length > 0 && (
        <div className="mt-6">
          <p className="eyebrow">Key topics</p>
          <ul className="mt-3 grid sm:grid-cols-2 gap-2">
            {topics.map((t) => (
              <li key={t} className="flex items-start gap-2 text-sm text-white/85">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}

      {benefits?.length > 0 && (
        <div className="mt-6">
          <p className="eyebrow">Benefits</p>
          <ul className="mt-3 space-y-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-white/85">
                <Check className="h-4 w-4 mt-0.5 text-brand-cyan shrink-0" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      )}

      {examples?.length > 0 && (
        <div className="mt-6">
          <p className="eyebrow">Example projects</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {examples.map((e) => (
              <span key={e} className="text-xs glass rounded-full px-3 py-1.5 text-white/80">
                {e}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        {price && (
          <div>
            <span className="font-display text-3xl font-semibold gradient-text">{price}</span>
            {priceSuffix && <span className="text-white/50 text-sm ml-1">/ {priceSuffix}</span>}
          </div>
        )}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onCta}
          className="btn-primary ml-auto"
        >
          {ctaLabel} <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </div>
  );
}
