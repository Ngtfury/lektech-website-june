"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { href: "/#ecosystem", label: "Ecosystem" },
  { href: "/#education", label: "Education" },
  { href: "/internship", label: "Internship" },
  { href: "/#development", label: "Build" },
  { href: "/#research", label: "Research" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container-x">
        <div
          className={`flex items-center justify-between rounded-full px-4 md:px-6 py-3 transition-all duration-300 ${
            scrolled ? "glass-strong" : "bg-transparent"
          }`}
        >
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative h-8 w-8 rounded-lg bg-gradient-to-br from-brand-blue via-brand-purple to-brand-orange shadow-[0_0_24px_-2px_rgba(168,85,247,0.6)]">
              <div className="absolute inset-[2px] rounded-[7px] bg-ink-950 flex items-center justify-center">
                <span className="font-display font-bold text-sm gradient-text">L</span>
              </div>
            </div>
            <span className="font-display font-semibold tracking-tight text-lg">
              LekTech
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm text-white/75">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="hover:text-white transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-brand-blue to-brand-purple transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link href="/internship" className="btn-primary text-sm py-2.5 px-5">
              Apply Now <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-full glass"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-3 glass-strong rounded-2xl p-4 flex flex-col gap-3"
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-white/85 py-1.5"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/internship" className="btn-primary justify-center mt-2" onClick={() => setOpen(false)}>
              Apply Now
            </Link>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
