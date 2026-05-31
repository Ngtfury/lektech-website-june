import Link from "next/link";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-20">
      <div className="container-x py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand-blue via-brand-purple to-brand-orange" />
            <span className="font-display font-semibold text-xl">LekTech</span>
          </div>
          <p className="mt-4 text-white/60 max-w-md">
            You don't just learn technology. You build the future. Education,
            development, research, and design — all in one ecosystem.
          </p>
          <div className="flex gap-3 mt-5">
            {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-9 w-9 rounded-full glass flex items-center justify-center hover:bg-white/10 transition"
                aria-label="social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow mb-3">Explore</p>
          <ul className="space-y-2 text-white/70 text-sm">
            <li><Link href="/#education">Education</Link></li>
            <li><Link href="/internship">Internship</Link></li>
            <li><Link href="/#development">Development</Link></li>
            <li><Link href="/#research">Research</Link></li>
            <li><Link href="/#design">Design</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-3">Contact</p>
          <ul className="space-y-2 text-white/70 text-sm">
            <li>hello@lektech.io</li>
            <li>+91 00000 00000</li>
            <li>Bengaluru, India</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-5 flex flex-col md:flex-row items-center justify-between text-xs text-white/40">
          <p>© {new Date().getFullYear()} LekTech. All rights reserved.</p>
          <p>Crafted with cinematic intent.</p>
        </div>
      </div>
    </footer>
  );
}
