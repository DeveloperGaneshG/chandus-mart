// App download section with 3D phone mockup

const { motion } = Motion;

const APP_FEATURES = [
  "Live order tracking on the map",
  "Exclusive app-only flash deals",
  "Reorder your favourites in one tap",
  "Scheduled weekly grocery deliveries",
];

function PhoneMockup() {
  return (
    <motion.div
      className="relative mx-auto"
      style={{ width: 200, perspective: "800px" }}
      animate={{ rotateY: [0, 5, 0, -5, 0], rotateX: [0, 2, 0, -2, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Phone shell */}
      <div
        className="relative rounded-[2.5rem] overflow-hidden border-4 border-ink-800 shadow-card"
        style={{ width: 180, height: 360, background: "#0A1410" }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-5 bg-ink-900 rounded-b-2xl z-10"/>

        {/* Screen content */}
        <div className="absolute inset-0 pt-6 flex flex-col overflow-hidden" style={{ background: "#0f1f18" }}>
          {/* Status bar */}
          <div className="flex justify-between px-4 py-1 text-[8px] text-em-400/70">
            <span>9:41</span><span>●●● ⌬ 🔋</span>
          </div>

          {/* App header */}
          <div className="px-4 py-2 flex items-center justify-between">
            <div>
              <div className="text-white text-[10px] font-bold">Good morning, Ravi 👋</div>
              <div className="text-em-400 text-[8px]">What'll you cook today?</div>
            </div>
            <div className="w-6 h-6 rounded-full bg-em-700 flex items-center justify-center text-[8px] text-white font-bold">R</div>
          </div>

          {/* Search bar */}
          <div className="mx-3 bg-white/10 rounded-xl px-3 py-1.5 flex items-center gap-2 mb-3">
            <svg width="8" height="8" viewBox="0 0 20 20" fill="#10B981"><path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd"/></svg>
            <span className="text-em-400/60 text-[8px]">Search groceries…</span>
          </div>

          {/* Banner */}
          <div className="mx-3 rounded-xl overflow-hidden mb-3" style={{ background: "linear-gradient(135deg, #077A57, #059669)", padding: "8px 10px" }}>
            <div className="text-white text-[8px] font-bold">🔥 Flash Sale Ends Tonight</div>
            <div className="text-em-200 text-[7px] mt-0.5">Veggies up to 40% OFF →</div>
          </div>

          {/* Category row */}
          <div className="px-3 flex gap-2 overflow-x-hidden mb-3">
            {["🥦","🥭","🌶️","🥛"].map((e, i) => (
              <div key={i} className="flex-shrink-0 w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-xs">{e}</div>
            ))}
          </div>

          {/* Product mini-cards */}
          <div className="px-3 grid grid-cols-2 gap-2">
            {[
              { name: "Mango 1kg", price: "₹120", emoji: "🥭", bg: "#1c2a20" },
              { name: "Toor Dal",  price: "₹135", emoji: "🫘", bg: "#1c2a20" },
            ].map(p => (
              <div key={p.name} className="rounded-xl p-2" style={{ background: p.bg }}>
                <div className="text-xl mb-1">{p.emoji}</div>
                <div className="text-white text-[8px] font-semibold leading-tight">{p.name}</div>
                <div className="text-em-400 text-[8px] font-bold mt-0.5">{p.price}</div>
                <div className="mt-1 bg-em-700 text-white text-[7px] rounded-lg px-2 py-0.5 text-center">Add</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Glow shadow */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-32 h-6 rounded-full bg-em-500/30 blur-xl"/>
    </motion.div>
  );
}

function AppPromo() {
  return (
    <section className="py-16 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl overflow-hidden relative grain" style={{ background: "linear-gradient(135deg, #022C20 0%, #053F2C 60%, #077A57 100%)" }}>
          {/* Blobs */}
          <div className="absolute top-[-80px] right-[-80px] w-64 h-64 rounded-full bg-em-500/15 blur-3xl pointer-events-none"/>
          <div className="absolute bottom-[-60px] left-[20%] w-48 h-48 rounded-full bg-sun-400/10 blur-3xl pointer-events-none"/>

          <div className="relative z-10 grid md:grid-cols-2 items-center gap-10 px-8 md:px-14 py-14">
            {/* Text side */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-em-800/60 border border-em-700/40 text-em-300 text-xs font-semibold mb-5">
                  Coming Soon to App Stores
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
                  Chandu's Mart{" "}
                  <span className="font-italic-serif text-em-400">in Your Pocket</span>
                </h2>
                <p className="mt-4 text-em-300 leading-relaxed text-sm md:text-base max-w-sm">
                  Order from anywhere, track your delivery live, and never run out of your kitchen essentials.
                </p>

                <ul className="mt-6 space-y-3">
                  {APP_FEATURES.map(f => (
                    <li key={f} className="flex items-start gap-3 text-sm text-em-200">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-em-600 flex items-center justify-center flex-shrink-0">
                        <svg width="8" height="8" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="1 6 4 10 11 2"/>
                        </svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button className="flex items-center gap-3 bg-white text-ink-900 px-5 py-3 rounded-2xl font-semibold text-sm hover:bg-ink-50 transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                    App Store
                  </button>
                  <button className="flex items-center gap-3 bg-white text-ink-900 px-5 py-3 rounded-2xl font-semibold text-sm hover:bg-ink-50 transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.31.17.65.24 1 .21l11.5-6.63-2.36-2.36-10.14 8.78zm14.93-8.61L5.83 8.08 3.18.24C2.88.41 2.67.7 2.67 1.09v21.82c0 .38.22.67.52.85l.01.01 11.91-8.62zM21 10.93l-2.58-1.49-2.78 2.78 2.78 2.78 2.6-1.5c.74-.43.74-1.15-.02-1.57zm-17.82 9.25L14.57 12 3.18 3.82v16.36z"/></svg>
                    Google Play
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Phone side */}
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <PhoneMockup />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

window.AppPromo = AppPromo;
