"use client";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { useBooking } from "@/components/booking/BookingProvider";

const items = [
  {
    label: "Logo",
    tag: "Identity",
    gradient: "from-brand-blue to-brand-cyan",
    img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=70",
    description: "Distinctive marks that carry the entire weight of your brand. Multiple concepts, vector files, and brand-mark guidelines.",
    deliverables: ["3 distinct concepts", "2 revision rounds", "Vector + raster exports", "Light + dark variants", "Usage guidelines"],
    timeline: "7–10 days",
    price: "₹7,999",
  },
  {
    label: "Poster",
    tag: "Campaign",
    gradient: "from-brand-purple to-brand-pink",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b8?auto=format&fit=crop&w=900&q=70",
    description: "High-impact campaign and event posters. Print-ready and social-ready. Designed to stop scrolls.",
    deliverables: ["Concept + copy direction", "Print + web sizes", "2 revision rounds", "Source files"],
    timeline: "3–5 days",
    price: "₹2,999",
  },
  {
    label: "Branding",
    tag: "System",
    gradient: "from-brand-orange to-brand-pink",
    img: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=70",
    description: "Full identity systems: logo, palette, type, voice, and a brand book your team will actually use.",
    deliverables: ["Logo system", "Type + color tokens", "Brand book PDF", "Social + print templates", "Voice guidelines"],
    timeline: "3–4 weeks",
    price: "₹29,999",
  },
  {
    label: "Social",
    tag: "Kit",
    gradient: "from-brand-cyan to-brand-blue",
    img: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=900&q=70",
    description: "Editable templates across Instagram, LinkedIn, X, and YouTube. Designed for consistency and speed.",
    deliverables: ["10 post templates", "Story + reel covers", "Editable in Figma/Canva", "Brand-aligned"],
    timeline: "5–7 days",
    price: "₹4,999",
  },
  {
    label: "Pitch Deck",
    tag: "Narrative",
    gradient: "from-brand-pink to-brand-purple",
    img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=70",
    description: "Investor-ready decks. Story, structure, design — done by people who've raised before.",
    deliverables: ["Story arc + outline", "12–16 designed slides", "Editable Keynote/Slides", "PDF export"],
    timeline: "7–12 days",
    price: "₹12,999",
  },
  {
    label: "Merch",
    tag: "Physical",
    gradient: "from-brand-orange to-brand-blue",
    img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=70",
    description: "Tees, stickers, hoodies, mugs — brand-aligned merch designs ready for production.",
    deliverables: ["3–5 design directions", "Print-ready files", "Mockups for socials", "Vendor-ready specs"],
    timeline: "7–10 days",
    price: "₹5,999",
  },
];

export default function DesignSection() {
  const { openDetails, openBooking } = useBooking();

  const bookFor = (it) =>
    openBooking({
      title: `Book your ${it.label} slot`,
      subtitle: "Tell us your brief. We'll confirm slot and timeline within 24 hours.",
      successMessage: `${it.label} slot request received.`,
      submitLabel: "Book Your Slot",
      prefill: { serviceType: it.label },
      fields: [
        { name: "name", label: "Full name", type: "text", required: true, placeholder: "Your full name" },
        { name: "email", label: "Email", type: "email", required: true, placeholder: "you@email.com" },
        { name: "serviceType", label: "Service", type: "text", readOnly: true },
        { name: "requirements", label: "Requirements / brief", type: "textarea", required: true, placeholder: "Brand context, audience, style references, constraints.", full: true },
        { name: "file", label: "Reference file (optional)", type: "file" },
      ],
    });

  const showItemDetails = (it) =>
    openDetails({
      eyebrow: it.tag,
      title: it.label,
      description: it.description,
      image: it.img,
      meta: [
        { label: "Timeline", value: it.timeline },
        { label: "Format", value: "Remote" },
        { label: "Output", value: "Source + exports" },
      ],
      topics: it.deliverables,
      price: it.price,
      priceSuffix: "project",
      ctaLabel: "Book Your Slot",
      onCta: () => bookFor(it),
    });

  return (
    <section id="design" className="section py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="08 — Design"
          title={<>Brands that <span className="gradient-text">refuse to be forgotten.</span></>}
          subtitle="Logos, posters, brand systems — crafted with obsessive attention to detail."
        />
      </div>

      {/* horizontal scroll gallery */}
      <div className="mt-12 overflow-x-auto no-scrollbar">
        <div className="flex gap-5 px-6 md:px-10 min-w-max pb-4">
          {items.concat(items).map((it, i) => (
            <motion.button
              type="button"
              key={i}
              onClick={() => showItemDetails(it)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % items.length) * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              className="text-left group relative w-[260px] md:w-[320px] aspect-[3/4] rounded-3xl overflow-hidden card-border glass focus:outline-none focus:ring-2 focus:ring-brand-purple/50"
            >
              <img
                src={it.img}
                alt={it.label}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${it.gradient} mix-blend-overlay opacity-60`} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
              <div className="absolute inset-0 grid-bg opacity-30" />
              <div className="absolute bottom-0 p-5 w-full">
                <p className="eyebrow">{it.tag}</p>
                <p className="mt-1 font-display text-2xl md:text-3xl">{it.label}</p>
                <div className="mt-3 flex items-center gap-2">
                  <span
                    onClick={(e) => { e.stopPropagation(); bookFor(it); }}
                    className="text-[11px] rounded-full px-3 py-1.5 bg-gradient-to-r from-brand-blue via-brand-purple to-brand-orange text-white shadow-[0_0_30px_-10px_rgba(168,85,247,0.6)]"
                  >
                    Book Your Slot
                  </span>
                  <span className="text-[11px] glass rounded-full px-3 py-1.5">View</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
