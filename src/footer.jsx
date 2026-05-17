// Newsletter + footer columns + tagline marquee

const { useState } = React;

const FOOTER_LINKS = {
  "Shop": ["Vegetables & Fruits", "Dairy & Lentils", "Pantry Staples", "Spices & Masaala", "Local Specials", "Flash Deals"],
  "Services": ["Same-Day Delivery", "Bulk Orders", "Monthly Subscriptions", "Festival Hampers", "Corporate Orders"],
  "About": ["Our Story", "27 Years", "Sourcing Partners", "Careers", "Press"],
};

const MARQUEE_WORDS = [
  "Fresh Daily", "Farm to Table", "Locally Sourced", "27 Years Strong",
  "Honest Prices", "Same-Day Delivery", "Andhra Authentic", "Trusted Since 1997",
];

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e) {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); }
  }

  return (
    <footer className="bg-ink-900 text-ink-200 pt-14 pb-6 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top: brand + newsletter */}
        <div className="grid md:grid-cols-2 gap-10 pb-10 border-b border-ink-700/50">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-em-600 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                  <path d="M8 24 Q12 12 28 6" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M8 24 Q10 18 16 14" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M8 24 Q14 20 20 18" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="font-display font-bold text-white text-lg">
                Chandu's <span className="font-italic-serif text-em-400">Mart</span>
              </span>
            </div>
            <p className="text-ink-400 text-sm leading-relaxed max-w-xs">
              Your neighbourhood supermarket on Sugar Factory Road, Balarampuram, Hanuman Junction.
              Serving Krishna district families since 1997.
            </p>
            <div className="mt-5 space-y-2 text-sm text-ink-400">
              <div className="flex items-start gap-2">
                <svg className="mt-0.5 flex-shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                Sugar Factory Rd, Balarampuram, Hanuman Junction, Krishna, AP 521105
              </div>
              <div className="flex items-center gap-2">
                <svg className="flex-shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 7.8 19.79 19.79 0 01.11 4.18 2 2 0 012.1 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.1a16 16 0 006 6l.45-.45a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                +91 98765 43210
              </div>
              <div className="flex items-center gap-2">
                <svg className="flex-shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>
                </svg>
                Mon – Sun: 6:30 AM – 9:30 PM
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-bold text-white text-base mb-2">Get Weekly Deals in Your Inbox</h4>
            <p className="text-sm text-ink-400 mb-4">Fresh deals every Monday morning. No spam, unsubscribe anytime.</p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-em-400 text-sm font-medium">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Subscribed! Watch your inbox.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-4 py-2.5 rounded-xl bg-ink-800 border border-ink-700 text-ink-100 text-sm placeholder-ink-500 focus:outline-none focus:border-em-500"
                />
                <button type="submit" className="px-5 py-2.5 bg-em-600 hover:bg-em-500 text-white rounded-xl text-sm font-semibold transition-colors">
                  Subscribe
                </button>
              </form>
            )}

            {/* Social */}
            <div className="mt-6">
              <p className="text-xs text-ink-500 mb-3 uppercase tracking-widest">Follow Us</p>
              <div className="flex gap-3">
                {[
                  { label: "Facebook", path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
                  { label: "Instagram", path: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" },
                ].map(s => (
                  <button key={s.label} className="w-9 h-9 rounded-lg bg-ink-800 border border-ink-700 flex items-center justify-center text-ink-400 hover:text-em-400 hover:border-em-700 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={s.path}/>
                    </svg>
                  </button>
                ))}
                <button className="w-9 h-9 rounded-lg bg-ink-800 border border-ink-700 flex items-center justify-center text-ink-400 hover:text-em-400 hover:border-em-700 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Links columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 py-10 border-b border-ink-700/50">
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h5 className="font-semibold text-white text-sm mb-4">{title}</h5>
              <ul className="space-y-2.5">
                {links.map(l => (
                  <li key={l}>
                    <a href="#" className="text-sm text-ink-400 hover:text-em-400 transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} Chandu's Mart, Hanuman Junction. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-ink-500 hover:text-ink-300">Privacy Policy</a>
            <a href="#" className="text-xs text-ink-500 hover:text-ink-300">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Tagline marquee strip */}
      <div className="mt-8 border-t border-ink-800 py-4 overflow-hidden">
        <div className="marquee-track flex gap-12 whitespace-nowrap">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((w, i) => (
            <span key={i} className="inline-flex items-center gap-4 text-ink-600 text-xs font-semibold uppercase tracking-widest">
              {w}
              <span className="w-1 h-1 rounded-full bg-em-800 inline-block"/>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;
