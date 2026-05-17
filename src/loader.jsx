// Cinematic loading curtain

const { useState, useEffect } = React;
const { motion, AnimatePresence } = Motion;

function Loader({ onDone }) {
  const [phase, setPhase] = useState(0); // 0=show, 1=exit

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1800);
    const t2 = setTimeout(() => onDone && onDone(), 2600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <AnimatePresence>
      {phase < 1 && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{ background: "#060b09" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Top curtain */}
          <motion.div
            className="absolute inset-x-0 top-0 bg-em-950 origin-top"
            initial={{ scaleY: 1 }}
            animate={phase === 1 ? { scaleY: 0 } : { scaleY: 1 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            style={{ height: "50%" }}
          />
          {/* Bottom curtain */}
          <motion.div
            className="absolute inset-x-0 bottom-0 bg-em-950 origin-bottom"
            initial={{ scaleY: 1 }}
            animate={phase === 1 ? { scaleY: 0 } : { scaleY: 1 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            style={{ height: "50%" }}
          />

          {/* Brand centre */}
          <motion.div
            className="relative z-10 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Leaf icon */}
            <motion.div
              className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-em-600 flex items-center justify-center shadow-glow"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 4 C24 4 28 10 28 18 C28 24 24 28 16 28 C8 28 4 24 4 16 C4 8 8 4 16 4Z" fill="rgba(255,255,255,0.15)"/>
                <path d="M8 24 Q12 12 28 6" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M8 24 Q10 18 16 14" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M8 24 Q14 20 20 18" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </motion.div>

            <h1 className="font-display text-4xl font-bold text-white tracking-tight">
              Chandu's <span className="font-italic-serif text-em-400">Mart</span>
            </h1>
            <p className="mt-2 text-em-400 text-sm font-medium tracking-widest uppercase">
              Hanuman Junction · Est. 1997
            </p>

            {/* Loading bar */}
            <div className="mt-8 w-48 mx-auto h-0.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-em-500 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

window.Loader = Loader;
