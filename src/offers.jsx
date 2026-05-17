// Flash sale + festival offer cards + offer marquee

const { useState, useEffect } = React;
const { motion } = Motion;

function useCountdown(targetDate) {
  const calc = () => {
    const diff = new Date(targetDate) - Date.now();
    if (diff <= 0) return { h: 0, m: 0, s: 0 };
    return {
      h: Math.floor(diff / 3600000) % 24,
      m: Math.floor(diff / 60000) % 60,
      s: Math.floor(diff / 1000) % 60,
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

function Pad(n) { return String(n).padStart(2, "0"); }

const FESTIVAL_DEALS = [
  {
    tag: "Sankranti Special",
    title: "Pongal Bundle",
    desc: "Raw rice · Jaggery · New earthen pot · Fresh turmeric",
    price: "₹299",
    originalPrice: "₹420",
    emoji: "🪔",
    bg: "from-sun-100 to-sun-50",
    border: "border-sun-200",
  },
  {
    tag: "Local Sweet",
    title: "Ariselu Pack",
    desc: "Handmade Andhra sesame-jaggery sweets. 500g, traditional recipe.",
    price: "₹165",
    originalPrice: "₹200",
    emoji: "🍯",
    bg: "from-em-100 to-em-50",
    border: "border-em-200",
  },
  {
    tag: "Mango Season",
    title: "Banganapalli Box",
    desc: "5 kg of premium Banganapalli mangoes, sourced from Nuzvid orchards.",
    price: "₹550",
    originalPrice: "₹680",
    emoji: "🥭",
    bg: "from-sun-50 to-amber-50",
    border: "border-sun-100",
  },
];

const MARQUEE_OFFERS = [
  "🔥 Buy 2 Get 1 FREE on all Lentils",
  "🥭 Mango Season — Banganapalli 1kg @ ₹120",
  "🥛 Fresh Curd 500g FREE with 2L Milk purchase",
  "🌶️ Guntur Mirchi — 20% OFF this week",
  "🍚 Sona Masoori 5kg @ ₹285 — limited stock",
  "🪔 Sankranti bundles now available",
  "🚚 Free delivery on orders above ₹499",
  "⭐ New arrivals every Monday & Thursday",
];

function FlashSaleTimer() {
  // target: tomorrow at midnight
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  const { h, m, s } = useCountdown(tomorrow);

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl grain"
      style={{ background: "linear-gradient(135deg, #022C20 0%, #053F2C 50%, #077A57 100%)" }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-[-60px] right-[-60px] w-48 h-48 rounded-full bg-em-600/20 blur-3xl pointer-events-none"/>
      <div className="absolute bottom-[-40px] left-[-40px] w-32 h-32 rounded-full bg-sun-400/20 blur-2xl pointer-events-none"/>

      <div className="relative z-10 px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-400/30 text-red-300 text-xs font-semibold mb-4">
            <span className="pulse-dot w-2 h-2 rounded-full bg-red-400 inline-block"></span>
            FLASH SALE — Ends Tonight
          </span>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
            Up to <span className="text-sun-400">40% OFF</span>
            <br/>on Fresh Vegetables
          </h3>
          <p className="mt-3 text-em-300 text-sm max-w-xs">
            Daily fresh picks from local farms. Limited quantities available — order before they're gone.
          </p>
          <div className="mt-6">
            <Btn variant="sun" size="lg" href="#products">Grab the Deal →</Btn>
          </div>
        </div>

        {/* Timer */}
        <div className="flex-shrink-0">
          <p className="text-em-400 text-xs font-semibold text-center mb-3 uppercase tracking-widest">Ends in</p>
          <div className="flex items-center gap-2">
            {[["HRS", Pad(h)], ["MIN", Pad(m)], ["SEC", Pad(s)]].map(([label, val], i) => (
              <div key={label} className="flex items-center gap-2">
                <div className="bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-center min-w-[64px]">
                  <div className="font-display text-3xl font-bold text-white tab-nums leading-none">{val}</div>
                  <div className="text-em-400 text-[10px] font-semibold mt-1">{label}</div>
                </div>
                {i < 2 && <span className="text-white/40 font-bold text-xl leading-none mb-2">:</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Offers() {
  return (
    <section id="offers" className="py-16 px-4 max-w-7xl mx-auto">
      <Reveal>
        <SectionHeader
          tag="Today's Offers"
          title="Deals Too Good"
          titleItalic="to Miss"
          subtitle="Festival specials, seasonal bundles, and daily flash deals — all at our honest best price."
        />
      </Reveal>

      <FlashSaleTimer />

      {/* Festival cards */}
      <div className="mt-8 grid md:grid-cols-3 gap-5">
        {FESTIVAL_DEALS.map((deal, i) => (
          <motion.div
            key={deal.title}
            className={`sheen rounded-2xl border-2 bg-gradient-to-br ${deal.bg} ${deal.border} p-6 cursor-pointer hover:shadow-card transition-shadow`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -4 }}
          >
            <div className="text-4xl mb-4">{deal.emoji}</div>
            <Badge color={i === 0 ? "sun" : i === 1 ? "em" : "sun"} className="mb-2">{deal.tag}</Badge>
            <h4 className="font-display text-lg font-bold text-ink-900 mt-1">{deal.title}</h4>
            <p className="mt-2 text-sm text-ink-500 leading-relaxed">{deal.desc}</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="font-bold text-xl text-ink-900">{deal.price}</span>
              <span className="text-sm text-ink-400 line-through">{deal.originalPrice}</span>
              <span className="ml-auto text-xs font-bold text-em-700 bg-em-100 px-2 py-0.5 rounded-full">
                Save {Math.round((1 - parseInt(deal.price.replace("₹","")) / parseInt(deal.originalPrice.replace("₹",""))) * 100)}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Offer marquee strip */}
      <div className="mt-10 overflow-hidden rounded-2xl bg-em-950 py-3">
        <div className="marquee-track flex gap-8 whitespace-nowrap">
          {[...MARQUEE_OFFERS, ...MARQUEE_OFFERS].map((o, i) => (
            <span key={i} className="inline-flex items-center gap-2 text-em-300 text-sm font-medium px-4">
              {o}
              <span className="text-em-600 mx-2">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Offers = Offers;
