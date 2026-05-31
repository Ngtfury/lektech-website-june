"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ContactSection() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const up = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const field =
    "w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-brand-blue/60 focus:ring-2 focus:ring-brand-blue/30 transition";

  return (
    <section id="contact" className="section py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="10 — Contact"
          title={<>Let's talk. <span className="gradient-text">Properly.</span></>}
          subtitle="Questions, collaborations, or just vibes. We read every message."
        />

        <div className="mt-12 grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {[
              { icon: Mail, label: "Email", value: "lektechpvtltd@gmail.com", href: "mailto:lektechpvtltd@gmail.com" },
              { icon: Phone, label: "Phone", value: "+91 8590670823", href: "tel:+918590670823" },
              { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: "https://wa.me/918590670823?text=Hi%20LekTech%2C%20I%20have%20an%20inquiry." },
            ].map((c) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.label === "WhatsApp" ? "_blank" : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 rounded-2xl glass p-5 hover:bg-white/10 transition"
              >
                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center">
                  <c.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="eyebrow">{c.label}</p>
                  <p className="mt-1">{c.value}</p>
                </div>
              </motion.a>
            ))}
            <a
              href="https://wa.me/918590670823?text=Hi%20LekTech%2C%20I%20have%20an%20inquiry."
              target="_blank"
              rel="noreferrer"
              className="btn-primary w-full justify-center"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>

          <form
            onSubmit={(e) => { 
              e.preventDefault(); 
              const text = encodeURIComponent(`Hi LekTech,\n\nName: ${form.name}\nEmail: ${form.email}\nMessage: ${form.message}`);
              window.open(`https://wa.me/918590670823?text=${text}`, '_blank');
              setSent(true); 
            }}
            className="lg:col-span-3 glass card-border rounded-3xl p-6 md:p-8"
          >
            {sent ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-6">
                <CheckCircle2 className="mx-auto h-10 w-10 text-brand-cyan" />
                <h4 className="mt-3 font-display text-2xl">Message sent</h4>
                <p className="text-white/60 mt-1">We'll get back to you shortly.</p>
              </motion.div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="eyebrow">Name</label>
                    <input required value={form.name} onChange={up("name")} className={`${field} mt-2`} placeholder="Your name" />
                  </div>
                  <div>
                    <label className="eyebrow">Email</label>
                    <input required type="email" value={form.email} onChange={up("email")} className={`${field} mt-2`} placeholder="you@email.com" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="eyebrow">Message</label>
                    <textarea rows={5} value={form.message} onChange={up("message")} className={`${field} mt-2 resize-none`} placeholder="Tell us what you're thinking about." />
                  </div>
                </div>
                <button type="submit" className="btn-primary mt-6">
                  Send Message <Send className="h-4 w-4" />
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
