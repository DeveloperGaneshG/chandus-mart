// 8 animated aisle category cards

const { motion } = Motion;

const CATEGORIES = [
  { id: "vegetables", telugu: "కూర", name: "Koora", en: "Vegetables", emoji: "🥦", bg: "#F0FDF4", border: "#BBF7D0", desc: "Farm-fresh daily picks" },
  { id: "fruits",     telugu: "పండ్లు", name: "Pandlu", en: "Fruits",     emoji: "🥭", bg: "#FEFCE8", border: "#FDE68A", desc: "Seasonal & exotic" },
  { id: "dairy",      telugu: "పాలు & పప్పు", name: "Paalu & Pappu", en: "Dairy & Lentils", emoji: "🥛", bg: "#EFF6FF", border: "#BFDBFE", desc: "Protein & nutrition" },
  { id: "pantry",     telugu: "పంట్రీ", name: "Pantry", en: "Staples",   emoji: "🍚", bg: "#FAFAF9", border: "#D6D3D1", desc: "Rice, oil & essentials" },
  { id: "spices",     telugu: "మసాలా", name: "Masaala", en: "Spices",    emoji: "🌶️", bg: "#FFF1F2", border: "#FECDD3", desc: "Authentic Andhra flavors" },
  { id: "bakery",     telugu: "బేకరీ", name: "Bakery",  en: "Fresh Bakery", emoji: "🍞", bg: "#FFF7ED", border: "#FED7AA", desc: "Baked fresh daily" },
  { id: "snacks",     telugu: "స్నాక్స్", name: "Snacks", en: "Snacks & Sweets", emoji: "🍬", bg: "#FDF4FF", border: "#E9D5FF", desc: "Local & traditional" },
  { id: "home",       telugu: "ఇల్లు", name: "Home",   en: "Home & Kitchen", emoji: "🏠", bg: "#F0FDF4", border: "#A7F3D0", desc: "Daily household needs" },
];

function CategoryCard({ cat, index }) {
  return (
    <motion.a
      href="#products"
      className="sheen group flex flex-col items-center text-center p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:shadow-card hover:-translate-y-1"
      style={{ background: cat.bg, borderColor: cat.border }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <div className="text-4xl mb-3 select-none">{cat.emoji}</div>
      <div className="font-display font-bold text-ink-900 text-sm leading-tight">{cat.name}</div>
      <div className="text-xs text-ink-500 mt-0.5">{cat.en}</div>
      <div className="mt-2 text-[11px] text-ink-400 leading-relaxed">{cat.desc}</div>
      <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-em-700 opacity-0 group-hover:opacity-100 transition-opacity">
        Shop now
        <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="2" y1="8" x2="14" y2="8"/><polyline points="8 2 14 8 8 14"/>
        </svg>
      </div>
    </motion.a>
  );
}

function Categories() {
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <Reveal>
        <SectionHeader
          tag="Shop by Category"
          title="Find What You"
          titleItalic="Need"
          subtitle="Eight aisles of goodness — from farm-fresh vegetables to traditional Andhra sweets."
        />
      </Reveal>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {CATEGORIES.map((cat, i) => (
          <CategoryCard key={cat.id} cat={cat} index={i} />
        ))}
      </div>
    </section>
  );
}

window.Categories = Categories;
