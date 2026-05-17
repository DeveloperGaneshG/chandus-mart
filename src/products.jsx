// 20-item product grid with filters + add-to-cart fly animation

const { useState, useRef } = React;
const { motion, AnimatePresence } = Motion;

const ALL_PRODUCTS = [
  { id:1,  name:"Munagakaya",        en:"Drumstick",        emoji:"🥢", cat:"vegetables", price:28,  unit:"250g", badge:"Fresh",           badgeColor:"em"  },
  { id:2,  name:"Vankaya",           en:"Brinjal",          emoji:"🍆", cat:"vegetables", price:32,  unit:"500g", badge:"Farm Fresh",       badgeColor:"em"  },
  { id:3,  name:"Kakarakaya",        en:"Bitter Gourd",     emoji:"🫑", cat:"vegetables", price:24,  unit:"250g", badge:"Seasonal",         badgeColor:"ink" },
  { id:4,  name:"Bendakaya",         en:"Lady's Finger",    emoji:"🫛", cat:"vegetables", price:22,  unit:"250g", badge:"Fresh",           badgeColor:"em"  },
  { id:5,  name:"Arati Kaaya",       en:"Raw Banana",       emoji:"🍌", cat:"vegetables", price:30,  unit:"2 pcs",badge:"Local",           badgeColor:"ink" },
  { id:6,  name:"Banganapalli",      en:"Mango",            emoji:"🥭", cat:"fruits",     price:120, unit:"1 kg", badge:"Season Special",   badgeColor:"sun" },
  { id:7,  name:"Kobbari",           en:"Coconut",          emoji:"🥥", cat:"fruits",     price:28,  unit:"1 pc", badge:"Fresh",           badgeColor:"em"  },
  { id:8,  name:"Arati Pandu",       en:"Banana",           emoji:"🍌", cat:"fruits",     price:45,  unit:"6 pcs",badge:"Organic",         badgeColor:"em"  },
  { id:9,  name:"Jama Pandu",        en:"Guava",            emoji:"🍈", cat:"fruits",     price:35,  unit:"250g", badge:"Fresh",           badgeColor:"em"  },
  { id:10, name:"Paalu",             en:"Full Cream Milk",  emoji:"🥛", cat:"dairy",      price:54,  unit:"1 L",  badge:"Daily Fresh",     badgeColor:"em"  },
  { id:11, name:"Perugu",            en:"Fresh Curd",       emoji:"🫙", cat:"dairy",      price:38,  unit:"500g", badge:"Daily Fresh",     badgeColor:"em"  },
  { id:12, name:"Kandi Pappu",       en:"Toor Dal",         emoji:"🫘", cat:"dairy",      price:135, unit:"1 kg", badge:"Quality",         badgeColor:"ink" },
  { id:13, name:"Minapa Pappu",      en:"Urad Dal",         emoji:"🫘", cat:"dairy",      price:72,  unit:"500g", badge:"Quality",         badgeColor:"ink" },
  { id:14, name:"Sona Masoori",      en:"Rice",             emoji:"🍚", cat:"pantry",     price:285, unit:"5 kg", badge:"Best Seller",     badgeColor:"sun" },
  { id:15, name:"Pallilu Nune",      en:"Groundnut Oil",    emoji:"🫙", cat:"pantry",     price:178, unit:"1 L",  badge:"Cold Pressed",    badgeColor:"em"  },
  { id:16, name:"Chintapandu",       en:"Tamarind",         emoji:"🌿", cat:"pantry",     price:40,  unit:"200g", badge:"Local",           badgeColor:"ink" },
  { id:17, name:"Guntur Mirchi",     en:"Red Chili Powder", emoji:"🌶️", cat:"spices",     price:68,  unit:"200g", badge:"Guntur Special",  badgeColor:"red" },
  { id:18, name:"Avalu",             en:"Mustard Seeds",    emoji:"⚫", cat:"spices",     price:22,  unit:"100g", badge:"Fresh",           badgeColor:"ink" },
  { id:19, name:"Karivepaku",        en:"Curry Leaves",     emoji:"🌿", cat:"spices",     price:12,  unit:"bunch",badge:"Daily Fresh",     badgeColor:"em"  },
  { id:20, name:"Ariselu",           en:"Traditional Sweet",emoji:"🍯", cat:"local",      price:88,  unit:"200g", badge:"Homemade",        badgeColor:"sun" },
];

const FILTERS = [
  { key: "all",        label: "All" },
  { key: "vegetables", label: "Vegetables" },
  { key: "fruits",     label: "Fruits" },
  { key: "dairy",      label: "Dairy & Dal" },
  { key: "pantry",     label: "Pantry" },
  { key: "spices",     label: "Spices" },
  { key: "local",      label: "Local" },
];

function ProductCard({ product, onAdd }) {
  const [adding, setAdding] = useState(false);

  function handleAdd() {
    setAdding(true);
    onAdd(product);
    setTimeout(() => setAdding(false), 700);
  }

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-ring hover:shadow-card transition-shadow duration-300 overflow-hidden group"
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -3 }}
    >
      {/* Image area */}
      <div className="h-32 flex items-center justify-center text-5xl bg-ink-50/80 rounded-t-2xl select-none">
        {product.emoji}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <p className="font-semibold text-ink-900 text-sm leading-tight">{product.name}</p>
            <p className="text-xs text-ink-500">{product.en}</p>
          </div>
          <Badge color={product.badgeColor} className="flex-shrink-0 mt-0.5">{product.badge}</Badge>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div>
            <span className="font-bold text-ink-900 text-base tab-nums">₹{product.price}</span>
            <span className="text-xs text-ink-400 ml-1">/ {product.unit}</span>
          </div>
          <motion.button
            onClick={handleAdd}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 ${
              adding
                ? "bg-em-600 text-white scale-90"
                : "bg-em-50 text-em-700 hover:bg-em-600 hover:text-white"
            }`}
            whileTap={{ scale: 0.9 }}
          >
            {adding ? "✓ Added" : "+ Add"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

function Products() {
  const { addToCart } = useApp();
  const [filter, setFilter] = useState("all");

  const visible = filter === "all" ? ALL_PRODUCTS : ALL_PRODUCTS.filter(p => p.cat === filter);

  return (
    <section id="products" className="py-16 px-4 max-w-7xl mx-auto">
      <Reveal>
        <SectionHeader
          tag="Fresh Products"
          title="Farm to Your"
          titleItalic="Table"
          subtitle="Sourced fresh every morning. Over 500 products, all at honest prices."
        />
      </Reveal>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap mb-8">
        {FILTERS.map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              filter === f.key
                ? "bg-em-600 text-white shadow-soft"
                : "bg-ink-100 text-ink-600 hover:bg-ink-200"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        <AnimatePresence>
          {visible.map(p => (
            <ProductCard key={p.id} product={p} onAdd={addToCart} />
          ))}
        </AnimatePresence>
      </motion.div>

      <Reveal delay={0.2} className="mt-8 text-center">
        <Btn variant="outline" size="lg" href="#local">
          Explore Local Specialties →
        </Btn>
      </Reveal>
    </section>
  );
}

window.Products = Products;
