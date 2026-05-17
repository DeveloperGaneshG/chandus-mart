// Customer testimonials carousel

const { useState, useEffect } = React;
const { motion, AnimatePresence } = Motion;

const TESTIMONIALS = [
  {
    name: "Ravi Kumar Reddy",
    location: "Hanuman Junction",
    avatar: "RK",
    color: "#059669",
    rating: 5,
    text: "Chandu's Mart has been our family's only grocery store for the past 15 years. The vegetables are always fresh — sometimes still with soil from the farm! Delivery is super fast too.",
  },
  {
    name: "Padmavathi Devi",
    location: "Balarampuram",
    avatar: "PD",
    color: "#7C3AED",
    rating: 5,
    text: "I love the Guntur mirchi they stock — the genuine one from Guntur, not some watered-down variety. Their rice is excellent too. The staff recognise me by name after so many years.",
  },
  {
    name: "Suresh Babu Naidu",
    location: "Krishna District",
    avatar: "SN",
    color: "#D97706",
    rating: 5,
    text: "Best prices in the whole area. I checked three other shops before realising Chandu's Mart always has the best rates without any hidden games. Their Ariselu is amazing during Sankranti!",
  },
  {
    name: "Lakshmi Prasad",
    location: "Vijayawada",
    avatar: "LP",
    color: "#2563EB",
    rating: 5,
    text: "I drive 20 km just for their Banganapalli mangoes during season. No other shop has the real deal like they do — direct from Nuzvid orchards. My entire apartment complex orders from them now.",
  },
  {
    name: "Anand Rao Venkata",
    location: "Nuzvid",
    avatar: "AV",
    color: "#059669",
    rating: 5,
    text: "The same-day delivery is a game-changer. I ordered at 10am and had fresh vegetables by 5pm. Very reliable, very fresh. My mother-in-law approves, which says everything!",
  },
];

function TestimonialCard({ t }) {
  return (
    <div className="bg-white rounded-3xl shadow-ring p-7 flex flex-col gap-5 h-full">
      <StarRating rating={t.rating} size={16} />
      <p className="text-ink-700 leading-relaxed text-sm flex-1">"{t.text}"</p>
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
          style={{ background: t.color }}
        >
          {t.avatar}
        </div>
        <div>
          <div className="font-semibold text-ink-900 text-sm">{t.name}</div>
          <div className="text-xs text-ink-400">{t.location}</div>
        </div>
        <div className="ml-auto">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#E5E7EB">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const count = TESTIMONIALS.length;

  useEffect(() => {
    const id = setInterval(() => setCurrent(c => (c + 1) % count), 4500);
    return () => clearInterval(id);
  }, []);

  // Show 1 on mobile, 3 on desktop
  const visibleDesktop = [
    TESTIMONIALS[(current) % count],
    TESTIMONIALS[(current + 1) % count],
    TESTIMONIALS[(current + 2) % count],
  ];

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <Reveal className="text-center">
        <SectionHeader
          tag="Customer Love"
          title="What Our Families"
          titleItalic="Say"
          subtitle="Over 5,000 families across Krishna district trust us for their daily groceries."
          center
        />
      </Reveal>

      {/* Desktop: 3-up */}
      <div className="hidden md:grid md:grid-cols-3 gap-5">
        <AnimatePresence mode="wait">
          {visibleDesktop.map((t, i) => (
            <motion.div
              key={t.name + current + i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              <TestimonialCard t={t} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Mobile: single card */}
      <div className="md:hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
          >
            <TestimonialCard t={TESTIMONIALS[current]} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="mt-6 flex justify-center gap-2">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-6 bg-em-600" : "w-2 bg-ink-200"}`}
          />
        ))}
      </div>

      {/* Trust bar */}
      <Reveal delay={0.3} className="mt-10">
        <div className="flex flex-wrap justify-center gap-6 text-center">
          {[
            { icon: "⭐", label: "4.9 / 5", sub: "Average rating" },
            { icon: "💬", label: "2,400+", sub: "Reviews" },
            { icon: "🔁", label: "92%", sub: "Repeat customers" },
            { icon: "🚚", label: "15 min", sub: "Avg. response time" },
          ].map(s => (
            <div key={s.label} className="flex flex-col items-center gap-1">
              <span className="text-2xl">{s.icon}</span>
              <span className="font-display font-bold text-ink-900 text-lg tab-nums">{s.label}</span>
              <span className="text-xs text-ink-400">{s.sub}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

window.Testimonials = Testimonials;
