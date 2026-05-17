// Local Treasures 3D turntable + sourcing map

const { useState, useEffect, useRef } = React;
const { motion } = Motion;

const TREASURES = [
  { name: "Banganapalli Mango", telugu: "బంగినపల్లి మామిడి", emoji: "🥭", origin: "Nuzvid", desc: "The king of mangoes, grown in rich Krishna delta soil" },
  { name: "Guntur Mirchi",      telugu: "గుంటూర్ మిర్చి",     emoji: "🌶️", origin: "Guntur", desc: "World-famous for its fiery heat and deep red colour" },
  { name: "Sona Masoori Rice",  telugu: "సోనా మసూరి బియ్యం", emoji: "🍚", origin: "Eluru",  desc: "Premium short-grain rice from West Godavari paddies" },
  { name: "Palmyra Jaggery",    telugu: "తాటి బెల్లం",        emoji: "🍯", origin: "Gudivada", desc: "Handcrafted from palmyra sap — sweet, mineral-rich" },
  { name: "Fresh Coconuts",     telugu: "కొబ్బరి కాయ",        emoji: "🥥", origin: "Krishna dist.", desc: "Tender coconuts harvested from coastal groves" },
  { name: "Ariselu",            telugu: "అరిసెలు",            emoji: "🎑", origin: "Local", desc: "Traditional Andhra sweet made with rice flour & jaggery" },
];

const MAP_PINS = [
  { city: "Hanuman Junction", x: 50, y: 55, isHome: true,  color: "#059669" },
  { city: "Nuzvid",           x: 38, y: 38, isHome: false, color: "#F59E0B", product: "Mangoes" },
  { city: "Vijayawada",       x: 62, y: 45, isHome: false, color: "#3B82F6", product: "Market Hub" },
  { city: "Eluru",            x: 30, y: 28, isHome: false, color: "#8B5CF6", product: "Rice" },
  { city: "Guntur",           x: 70, y: 35, isHome: false, color: "#EF4444", product: "Chilli" },
  { city: "Gudivada",         x: 42, y: 62, isHome: false, color: "#D97706", product: "Jaggery" },
];

function Turntable() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => setActive(a => (a + 1) % TREASURES.length), 2800);
    return () => clearInterval(timerRef.current);
  }, [paused]);

  const item = TREASURES[active];
  const radius = 140;
  const count = TREASURES.length;

  return (
    <div className="flex flex-col lg:flex-row gap-10 items-center">
      {/* 3D wheel */}
      <div
        className="relative flex-shrink-0"
        style={{ width: 320, height: 320, perspective: "700px" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {TREASURES.map((t, i) => {
            const angle = (360 / count) * i;
            const isActive = i === active;
            return (
              <motion.button
                key={t.name}
                onClick={() => setActive(i)}
                className={`absolute flex flex-col items-center justify-center w-20 h-20 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                  isActive
                    ? "bg-em-600 border-em-400 shadow-glow scale-110"
                    : "bg-white/80 border-ink-200/60 hover:border-em-300 hover:bg-em-50 scale-90 opacity-70"
                }`}
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  transformStyle: "preserve-3d",
                }}
                animate={{ rotateY: 0 }}
              >
                <span className="text-3xl">{t.emoji}</span>
                <span className={`text-[10px] font-semibold mt-1 ${isActive ? "text-white" : "text-ink-500"}`}>
                  {t.origin}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Detail panel */}
      <motion.div
        key={active}
        className="flex-1 max-w-sm"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-em-100 text-em-800 text-xs font-semibold mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-em-500"></span>
          Sourced from {item.origin}
        </span>
        <div className="text-6xl mb-3">{item.emoji}</div>
        <h3 className="font-display text-2xl font-bold text-ink-900">{item.name}</h3>
        <p className="text-em-700 font-medium text-sm mt-1">{item.telugu}</p>
        <p className="mt-3 text-ink-500 leading-relaxed">{item.desc}</p>

        <div className="flex gap-2 mt-5">
          {TREASURES.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-em-600" : "w-1.5 bg-ink-200"}`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function SourcingMap() {
  return (
    <div className="relative w-full rounded-3xl overflow-hidden bg-em-950 p-6 md:p-10" style={{ minHeight: 320 }}>
      {/* Background grid */}
      <div className="absolute inset-0 dotted opacity-20 pointer-events-none"/>

      <div className="relative mb-6">
        <h4 className="font-display text-xl font-bold text-white">Our Sourcing Network</h4>
        <p className="text-em-400 text-sm mt-1">Direct farm-to-store connections across Krishna &amp; Godavari districts</p>
      </div>

      {/* SVG Map */}
      <div className="relative" style={{ height: 220 }}>
        {/* Connection lines from home */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {MAP_PINS.filter(p => !p.isHome).map(pin => (
            <line
              key={pin.city}
              x1="50" y1="55"
              x2={pin.x} y2={pin.y}
              stroke={pin.color}
              strokeWidth="0.4"
              strokeDasharray="1,1"
              opacity="0.5"
            />
          ))}
        </svg>

        {/* Pins */}
        {MAP_PINS.map(pin => (
          <div
            key={pin.city}
            className="absolute flex flex-col items-center"
            style={{ left: `${pin.x}%`, top: `${pin.y}%`, transform: "translate(-50%, -100%)" }}
          >
            {pin.isHome ? (
              <div className="w-5 h-5 rounded-full bg-em-500 border-2 border-white shadow-glow flex items-center justify-center pulse-dot">
                <div className="w-2 h-2 rounded-full bg-white"/>
              </div>
            ) : (
              <div className="w-3.5 h-3.5 rounded-full border-2 border-white" style={{ background: pin.color }}/>
            )}
            <div className={`mt-1 text-center ${pin.isHome ? "bg-em-600" : "bg-ink-800/80"} text-white text-[10px] px-1.5 py-0.5 rounded-md whitespace-nowrap`}>
              {pin.city}
              {!pin.isHome && <span className="opacity-70"> · {pin.product}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Local() {
  return (
    <section id="local" className="py-16 px-4 max-w-7xl mx-auto">
      <Reveal>
        <SectionHeader
          tag="Local Treasures"
          title="Straight from the"
          titleItalic="Region's Heart"
          subtitle="Andhra Pradesh's finest — sourced directly from the farms and artisans who grow and make them."
        />
      </Reveal>

      <Reveal delay={0.15}>
        <div className="bg-ink-50/60 border border-ink-200/40 rounded-3xl p-6 md:p-10 mb-10">
          <Turntable />
        </div>
      </Reveal>

      <Reveal delay={0.25}>
        <SourcingMap />
      </Reveal>
    </section>
  );
}

window.Local = Local;
