// Why-us feature cards + stats strip

const { motion } = Motion;

const FEATURES = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "100% Fresh Guarantee",
    desc: "Every item stocked fresh daily. If it's not fresh, we replace it — no questions asked.",
    bg: "#F0FDF4",
    color: "#059669",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: "Same-Day Delivery",
    desc: "Order before noon and receive your groceries the same evening, right at your doorstep.",
    bg: "#EFF6FF",
    color: "#2563EB",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: "Direct From Local Farms",
    desc: "We source directly from farmers in Krishna, Guntur, and West Godavari districts — no middlemen.",
    bg: "#FEFCE8",
    color: "#D97706",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
      </svg>
    ),
    title: "Honest Prices Always",
    desc: "Fair prices every day. We don't inflate to run fake sales. What you see is our best price.",
    bg: "#FFF1F2",
    color: "#E11D48",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>
    ),
    title: "Trusted Since 1997",
    desc: "Three generations of Hanuman Junction families have trusted us. We're not going anywhere.",
    bg: "#FDF4FF",
    color: "#9333EA",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>
      </svg>
    ),
    title: "No Hidden Charges",
    desc: "Free delivery above ₹499. No membership fees, no surprise charges at checkout. Ever.",
    bg: "#F0FDF4",
    color: "#059669",
  },
];

const STATS = [
  { value: "27", suffix: "+", label: "Years in Business" },
  { value: "5,000", suffix: "+", label: "Families Served" },
  { value: "98", suffix: "%", label: "Satisfaction Rate" },
  { value: "300", suffix: "+", label: "Local Products" },
];

function Why() {
  return (
    <section id="about" className="py-16 px-4 max-w-7xl mx-auto">
      <Reveal>
        <SectionHeader
          tag="Why Chandu's Mart"
          title="The Neighbourhood Store"
          titleItalic="You Can Trust"
          subtitle="We've been a part of your family's kitchen for 27 years. Here's what we promise every time."
        />
      </Reveal>

      {/* Feature cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            className="rounded-2xl p-6 border border-ink-100 hover:shadow-card transition-shadow cursor-default"
            style={{ background: f.bg }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: f.color + "22", color: f.color }}>
              {f.icon}
            </div>
            <h4 className="font-display font-bold text-ink-900 text-base">{f.title}</h4>
            <p className="mt-2 text-sm text-ink-500 leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Stats strip */}
      <Reveal>
        <div className="rounded-3xl overflow-hidden" style={{ background: "linear-gradient(135deg, #022C20 0%, #075F44 100%)" }}>
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/10">
            {STATS.map((s, i) => (
              <div key={i} className="text-center py-10 px-6">
                <div className="font-display text-4xl font-bold text-white tab-nums">
                  {s.value}<span className="text-em-400">{s.suffix}</span>
                </div>
                <div className="mt-2 text-em-300 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

window.Why = Why;
