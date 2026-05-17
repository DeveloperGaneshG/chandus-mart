// Sticky glass navbar + mobile drawer

const { useState, useEffect } = React;
const { motion, AnimatePresence } = Motion;

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Offers", href: "#offers" },
  { label: "Local", href: "#local" },
  { label: "About", href: "#about" },
];

function Nav() {
  const { cartCount, toggleCart, dark, toggleDark } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "glass shadow-soft" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center h-16 gap-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-em-600 flex items-center justify-center shadow-sm">
              <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
                <path d="M8 24 Q12 12 28 6" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M8 24 Q10 18 16 14" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M8 24 Q14 20 20 18" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="font-display font-bold text-ink-900 text-[17px] leading-none">
              Chandu's <span className="font-italic-serif text-em-700">Mart</span>
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-1 ml-4">
            {NAV_LINKS.map(l => (
              <a
                key={l.label}
                href={l.href}
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-ink-600 hover:text-ink-900 hover:bg-ink-100/60 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-xs mx-4">
            <div className="relative w-full">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" width="15" height="15" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd"/>
              </svg>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search groceries…"
                className="w-full pl-9 pr-4 py-2 text-sm bg-ink-100/70 border border-ink-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-em-500/40 focus:bg-white transition placeholder-ink-400"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            {/* Dark toggle */}
            <button
              onClick={toggleDark}
              className="p-2 rounded-lg text-ink-500 hover:bg-ink-100 transition-colors hidden md:flex"
              aria-label="Toggle dark mode"
            >
              {dark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                  <line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>

            {/* Cart button */}
            <button
              onClick={toggleCart}
              className="relative p-2 rounded-xl bg-em-600 hover:bg-em-700 text-white transition-colors"
              aria-label="Open cart"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 flex items-center justify-center rounded-full bg-sun-400 text-ink-900 text-[10px] font-bold leading-none">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="md:hidden p-2 rounded-lg text-ink-600 hover:bg-ink-100 transition-colors"
              aria-label="Open menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              key="overlay"
              className="fixed inset-0 z-[60] bg-ink-900/40 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              key="drawer"
              className="fixed top-0 right-0 bottom-0 z-[70] w-72 bg-white shadow-card md:hidden flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-ink-100">
                <span className="font-display font-bold text-ink-900">Menu</span>
                <button onClick={() => setDrawerOpen(false)} className="p-1.5 rounded-lg hover:bg-ink-100">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>

              {/* Mobile search */}
              <div className="px-4 py-3 border-b border-ink-100">
                <div className="relative">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd"/>
                  </svg>
                  <input
                    type="text"
                    placeholder="Search groceries…"
                    className="w-full pl-8 pr-3 py-2 text-sm bg-ink-100 rounded-lg focus:outline-none"
                  />
                </div>
              </div>

              <nav className="flex-1 py-4 px-3">
                {NAV_LINKS.map(l => (
                  <a
                    key={l.label}
                    href={l.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-3 px-3 py-3 rounded-xl text-ink-700 font-medium hover:bg-em-50 hover:text-em-700 transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>

              <div className="px-4 py-4 border-t border-ink-100 flex items-center gap-3">
                <button onClick={toggleDark} className="flex items-center gap-2 text-sm text-ink-600 px-3 py-2 rounded-lg hover:bg-ink-100 transition-colors">
                  {dark ? "Light Mode" : "Dark Mode"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

window.Nav = Nav;
