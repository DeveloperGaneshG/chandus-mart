// Hero section with floating grocery SVGs

const { useRef } = React;
const { motion } = Motion;

const FLOATERS = [
  { Component: "MangoSVG",    size: 100, x: "8%",  y: "18%", delay: 0,    r: "-8deg",  style: { "--r": "-8deg" } },
  { Component: "CoconutSVG",  size: 90,  x: "80%", y: "12%", delay: 0.4,  r: "10deg",  style: { "--r": "10deg" } },
  { Component: "DrumstickSVG",size: 72,  x: "88%", y: "52%", delay: 0.8,  r: "-15deg", style: { "--r": "-15deg" } },
  { Component: "ChiliSVG",    size: 68,  x: "4%",  y: "62%", delay: 1.2,  r: "12deg",  style: { "--r": "12deg" } },
  { Component: "BananaSVG",   size: 86,  x: "72%", y: "72%", delay: 0.6,  r: "-6deg",  style: { "--r": "-6deg" } },
  { Component: "TomatoSVG",   size: 70,  x: "20%", y: "78%", delay: 1.0,  r: "8deg",   style: { "--r": "8deg" } },
  { Component: "CurryLeafSVG",size: 65,  x: "55%", y: "8%",  delay: 0.2,  r: "-18deg", style: { "--r": "-18deg" } },
  { Component: "OnionSVG",    size: 72,  x: "38%", y: "80%", delay: 1.4,  r: "14deg",  style: { "--r": "14deg" } },
];

const STATS = [
  { value: "27", unit: "yrs", label: "Serving Hanuman Junction" },
  { value: "5k+", unit: "", label: "Happy Families" },
  { value: "500+", unit: "", label: "Local Products" },
  { value: "Same", unit: "day", label: "Delivery Available" },
];

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col overflow-hidden pt-16">
      {/* Mesh blobs */}
      <div className="mesh-blob w-[600px] h-[600px] bg-em-200 top-[-200px] left-[-150px]" />
      <div className="mesh-blob w-[400px] h-[400px] bg-sun-200 bottom-[10%] right-[-100px]" />
      <div className="mesh-blob w-[300px] h-[300px] bg-em-100 top-[40%] left-[30%]" />

      {/* Dotted bg */}
      <div className="absolute inset-0 dotted opacity-40 pointer-events-none" />

      {/* Floating grocery SVGs */}
      {FLOATERS.map(({ Component, size, x, y, delay, style }) => (
        <div
          key={Component + x}
          className="floaty absolute hidden lg:block pointer-events-none select-none"
          style={{ left: x, top: y, ...style }}
        >
          {window[Component] ? React.createElement(window[Component], { size }) : null}
        </div>
      ))}

      {/* Centre content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 py-20">
        {/* Pill tag */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-em-100 border border-em-200 text-em-800 text-sm font-medium mb-6">
            <span className="pulse-dot w-2 h-2 rounded-full bg-em-500 inline-block"></span>
            Fresh deliveries every morning · Hanuman Junction
          </span>
        </motion.div>

        <motion.h1
          className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-ink-900 leading-[1.05] max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          27 Years of{" "}
          <span className="font-italic-serif text-em-700">Freshness</span>
          <br/>Delivered to{" "}
          <span className="font-italic-serif text-sun-600">Your Door</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-ink-500 text-lg md:text-xl max-w-xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          Sugar Factory Road, Balarampuram — your neighbourhood supermarket since 1997.
          Farm-fresh produce, authentic Andhra spices, same-day delivery.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap gap-3 justify-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Btn variant="primary" size="xl" href="#products">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            Shop Now
          </Btn>
          <Btn variant="outline" size="xl" href="#offers">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            See Offers
          </Btn>
        </motion.div>

        {/* Trust chips */}
        <motion.div
          className="mt-8 flex flex-wrap gap-2 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          {["✓ 100% Fresh", "✓ Local Sourcing", "✓ Same-Day Delivery", "✓ Trusted Since 1997"].map(t => (
            <span key={t} className="chip">{t}</span>
          ))}
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        className="relative z-10 glass mx-4 mb-6 md:mx-8 rounded-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-ink-200/40">
          {STATS.map((s, i) => (
            <div key={i} className="flex flex-col items-center py-5 px-4 gap-0.5">
              <span className="font-display text-2xl font-bold text-ink-900 tab-nums">
                {s.value}<span className="text-em-600 text-lg">{s.unit}</span>
              </span>
              <span className="text-xs text-ink-500 text-center">{s.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-ink-400"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        <span className="text-xs">scroll</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </motion.div>
    </section>
  );
}

window.Hero = Hero;
