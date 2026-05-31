/**
 * Rule-based LekBot used when OPENAI_API_KEY is missing.
 * Returns the same shape as the AI: { reply, actions, followups }.
 */
const RULES = [
  {
    match: /(web|mern|react|node|frontend|fullstack|full[-\s]?stack)/i,
    reply:
      "MERN Stack is your fastest path to shipping web apps. Pair it with Internship Tier 1 or 2 to build real projects with mentors.",
    actions: [
      { type: "scroll", target: "education", label: "See MERN course" },
      { type: "scroll", target: "internship", label: "Browse internships" },
    ],
    followups: ["Which tier suits a beginner?", "How long does it take?"],
  },
  {
    match: /(cyber|security|hack|pen[-\s]?test|owasp)/i,
    reply:
      "Our Cyber Security course is labs-first — 12 weeks of offensive + defensive work. Tier 2 internship is a great pairing.",
    actions: [
      { type: "scroll", target: "education", label: "Cyber Security course" },
      { type: "scroll", target: "internship", label: "See tiers" },
    ],
    followups: ["What's covered?", "Any prerequisites?"],
  },
  {
    match: /(cloud|aws|gcp|azure|kubernetes|docker|devops)/i,
    reply:
      "Cloud Computing — 12 weeks across AWS, GCP, Docker, K8s. Pairs perfectly with Tier 3 internship for production deploys.",
    actions: [
      { type: "scroll", target: "education", label: "Cloud course" },
      { type: "scroll", target: "internship", label: "Tier 3 details" },
    ],
    followups: ["Show me the syllabus", "What's the price?"],
  },
  {
    match: /(data|ml|machine learning|python|analytics|statistics)/i,
    reply:
      "Data Science covers Python, ML, SQL, and storytelling. 12 weeks. Tier 2 is the typical pairing for portfolio projects.",
    actions: [{ type: "scroll", target: "education", label: "Data Science course" }],
    followups: ["Recommend an internship tier", "Can I publish a paper?"],
  },
  {
    match: /(network|cisco|packet|routing|switching)/i,
    reply: "Networking — 10 weeks, OSI deep dive, Wireshark labs, cloud networking.",
    actions: [{ type: "scroll", target: "education", label: "Networking course" }],
    followups: ["Tier 1 for me?", "Career path?"],
  },
  {
    match: /(intern|tier|placement|hire|hiring)/i,
    reply:
      "Three tiers: Tier 1 (Beginner, 4w), Tier 2 (Intermediate, 8w, most popular), Tier 3 (Advanced, 12w, hiring referrals).",
    actions: [{ type: "scroll", target: "internship", label: "Compare tiers" }],
    followups: ["Which tier fits me?", "Apply now"],
  },
  {
    match: /(project|build|need.*project|mini|main|paper|research)/i,
    reply:
      "We deliver Mini, Main, and Paper-submission projects — mentor-led with portfolio outputs.",
    actions: [{ type: "scroll", target: "research", label: "Research projects" }],
    followups: ["Mini vs Main?", "Paper publication support?"],
  },
  {
    match: /(design|logo|poster|brand|branding|deck|merch)/i,
    reply:
      "Our Design studio handles Logo, Poster, Branding systems, Social kits, Pitch decks, and Merch. Book a slot in seconds.",
    actions: [{ type: "scroll", target: "design", label: "See design services" }],
    followups: ["Show pricing", "Book a logo"],
  },
  {
    match: /(career|path|roadmap|guide|recommend)/i,
    reply:
      "I can build you a personalized roadmap. Open the Career Path Builder — it takes 30 seconds.",
    actions: [{ type: "scroll", target: "career", label: "Open Career Builder" }],
    followups: ["I want to learn web dev", "I want a job in cyber"],
  },
  {
    match: /(buy|purchase|marketplace|store|kit|template)/i,
    reply: "Browse the Project Marketplace — purchasable starter kits and templates.",
    actions: [{ type: "scroll", target: "marketplace", label: "Open marketplace" }],
    followups: ["What's included?", "Refund policy?"],
  },
  {
    match: /(portfolio|case study|case studies|past work|examples)/i,
    reply: "Take a look at our case studies — real problems, real solutions, real outcomes.",
    actions: [{ type: "scroll", target: "portfolio", label: "View case studies" }],
    followups: ["More case studies", "Hire LekTech"],
  },
  {
    match: /(price|cost|fee|how much|pay|payment)/i,
    reply:
      "Internships start at ₹1,999. Courses ₹9,999–₹14,999. Design from ₹2,999. Want to checkout? Open the Marketplace.",
    actions: [{ type: "scroll", target: "marketplace", label: "Buy now" }],
    followups: ["Show internships", "Refund policy?"],
  },
  {
    match: /(contact|talk|whatsapp|email|phone|reach)/i,
    reply: "I'll take you to Contact — email, phone, and WhatsApp are all there.",
    actions: [{ type: "scroll", target: "contact", label: "Contact" }],
    followups: ["I want to apply now"],
  },
  {
    match: /(hi|hello|hey|sup|namaste)/i,
    reply:
      "Hey 👋 I'm LekBot. Tell me what you want to do — learn, build, get a project, or hire us — and I'll guide you.",
    actions: [
      { type: "scroll", target: "career", label: "Build my path" },
      { type: "scroll", target: "internship", label: "Internships" },
    ],
    followups: ["I want to learn web dev", "Best internship for me?"],
  },
];

const DEFAULT = {
  reply:
    "I'm here to guide you across LekTech. Tell me your goal — learn, build, get a project, or hire — and I'll point you to the right place.",
  actions: [
    { type: "scroll", target: "career", label: "Open Career Builder" },
    { type: "scroll", target: "ecosystem", label: "Explore ecosystem" },
  ],
  followups: ["I want to learn cyber", "Recommend an internship", "I need a project"],
};

export function ruleReply(message) {
  const m = String(message || "");
  for (const r of RULES) {
    if (r.match.test(m)) return { reply: r.reply, actions: r.actions, followups: r.followups };
  }
  return DEFAULT;
}
