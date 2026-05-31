"use client";
import { useEffect } from "react";
import { getStoredIntent } from "./PersonalizationModal";

/**
 * Adds a subtle glow ring to sections matching the user's chosen intent.
 * Mounted once at root.
 */
export default function IntentHighlighter() {
  useEffect(() => {
    const apply = (targets) => {
      // remove old highlights
      document.querySelectorAll("[data-intent-highlight]").forEach((el) => {
        el.removeAttribute("data-intent-highlight");
        el.classList.remove("intent-active");
      });
      if (!targets) return;
      targets.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.setAttribute("data-intent-highlight", "true");
          el.classList.add("intent-active");
        }
      });
    };

    const stored = getStoredIntent();
    if (stored?.targets) apply(stored.targets);

    const onIntent = (e) => apply(e.detail?.targets);
    window.addEventListener("lektech:intent", onIntent);
    return () => window.removeEventListener("lektech:intent", onIntent);
  }, []);

  return null;
}
