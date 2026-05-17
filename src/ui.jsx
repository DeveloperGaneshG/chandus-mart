// UI primitives and global AppContext

const { createContext, useContext, useRef, useEffect, useState } = React;
const { motion, AnimatePresence, useInView } = Motion;

const AppContext = createContext({
  cart: [], cartOpen: false, dark: false,
  addToCart: () => {}, removeFromCart: () => {}, updateQty: () => {},
  toggleCart: () => {}, toggleDark: () => {},
  cartCount: 0, cartTotal: 0,
});
window.AppContext = AppContext;

function useApp() { return useContext(window.AppContext); }
window.useApp = useApp;

// ── Btn ──────────────────────────────────────────────────────────────
function Btn({ children, variant = "primary", size = "md", className = "", onClick, as: Tag = "button", href, ...rest }) {
  const base = "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-em-500";
  const variants = {
    primary: "bg-em-600 hover:bg-em-700 active:scale-95 text-white shadow-soft",
    outline: "border border-em-600 text-em-700 hover:bg-em-50 active:scale-95",
    ghost: "text-ink-700 hover:bg-ink-100 active:scale-95",
    sun: "bg-sun-400 hover:bg-sun-500 text-ink-900 shadow-soft active:scale-95",
  };
  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base",
    xl: "px-8 py-4 text-lg",
  };
  if (href) {
    return <a href={href} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>{children}</a>;
  }
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
window.Btn = Btn;

// ── Reveal (scroll-triggered fade-up) ─────────────────────────────────
function Reveal({ children, delay = 0, className = "", y = 28 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
window.Reveal = Reveal;

// ── Badge ─────────────────────────────────────────────────────────────
function Badge({ children, color = "em", className = "" }) {
  const colors = {
    em: "bg-em-100 text-em-800",
    sun: "bg-sun-100 text-sun-700",
    ink: "bg-ink-100 text-ink-700",
    red: "bg-red-100 text-red-700",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${colors[color] || colors.em} ${className}`}>
      {children}
    </span>
  );
}
window.Badge = Badge;

// ── StarRating ────────────────────────────────────────────────────────
function StarRating({ rating = 5, size = 14 }) {
  return (
    <span className="inline-flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill={i <= rating ? "#F59E0B" : "#D1D5DB"}>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </span>
  );
}
window.StarRating = StarRating;

// ── SectionHeader ─────────────────────────────────────────────────────
function SectionHeader({ tag, title, titleItalic, subtitle, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      {tag && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-em-100 text-em-800 text-xs font-semibold mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-em-500 inline-block"></span>
          {tag}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-900">
        {title}{" "}
        {titleItalic && <span className="font-italic-serif text-em-700">{titleItalic}</span>}
      </h2>
      {subtitle && <p className="mt-3 text-ink-500 text-base max-w-xl">{subtitle}</p>}
    </div>
  );
}
window.SectionHeader = SectionHeader;
