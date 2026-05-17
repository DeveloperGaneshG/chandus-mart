// Slide-in cart sidebar + floating action button

const { motion, AnimatePresence } = Motion;

function CartItem({ item, onUpdate, onRemove }) {
  return (
    <div className="flex gap-3 py-4 border-b border-ink-100 last:border-0">
      <div className="w-12 h-12 rounded-xl bg-ink-50 flex items-center justify-center text-2xl flex-shrink-0 select-none">
        {item.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-ink-900 text-sm leading-tight truncate">{item.name}</p>
        <p className="text-xs text-ink-400">{item.en} · {item.unit}</p>
        <p className="text-em-700 font-bold text-sm mt-1">₹{item.price * item.qty}</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <button onClick={() => onRemove(item.id)} className="text-ink-300 hover:text-red-500 transition-colors p-0.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
          </svg>
        </button>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onUpdate(item.id, item.qty - 1)}
            className="w-6 h-6 rounded-md bg-ink-100 hover:bg-ink-200 flex items-center justify-center text-ink-700 font-bold text-sm transition-colors"
          >−</button>
          <span className="w-6 text-center text-sm font-semibold tab-nums">{item.qty}</span>
          <button
            onClick={() => onUpdate(item.id, item.qty + 1)}
            className="w-6 h-6 rounded-md bg-em-100 hover:bg-em-200 flex items-center justify-center text-em-800 font-bold text-sm transition-colors"
          >+</button>
        </div>
      </div>
    </div>
  );
}

function Cart() {
  const { cart, cartOpen, cartCount, cartTotal, toggleCart, removeFromCart, updateQty } = useApp();

  return (
    <>
      {/* FAB */}
      <AnimatePresence>
        {!cartOpen && cartCount > 0 && (
          <motion.button
            key="fab"
            onClick={toggleCart}
            className="fixed bottom-6 right-6 z-40 flex items-center gap-3 bg-em-600 hover:bg-em-700 text-white px-5 py-3 rounded-2xl shadow-glow font-semibold text-sm transition-colors"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            <span className="tab-nums">{cartCount} item{cartCount !== 1 ? "s" : ""}</span>
            <span className="bg-white/20 rounded-lg px-2 py-0.5 text-xs tab-nums">₹{cartTotal}</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-50 bg-ink-900/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            key="sidebar"
            className="fixed top-0 right-0 bottom-0 z-[60] w-full max-w-sm bg-white shadow-card flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-ink-100">
              <div>
                <h3 className="font-display font-bold text-ink-900">Your Cart</h3>
                <p className="text-xs text-ink-400 mt-0.5">{cartCount} item{cartCount !== 1 ? "s" : ""}</p>
              </div>
              <button onClick={toggleCart} className="p-2 rounded-xl hover:bg-ink-100 text-ink-500 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
                  <div className="text-5xl">🛒</div>
                  <div>
                    <p className="font-semibold text-ink-900">Your cart is empty</p>
                    <p className="text-sm text-ink-400 mt-1">Add fresh groceries to get started</p>
                  </div>
                  <Btn variant="outline" size="md" onClick={toggleCart} href="#products">Browse Products</Btn>
                </div>
              ) : (
                <div>
                  {cart.map(item => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onUpdate={updateQty}
                      onRemove={removeFromCart}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-ink-100 px-5 py-5 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-500">Subtotal</span>
                  <span className="font-bold text-ink-900 tab-nums">₹{cartTotal}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-500">Delivery</span>
                  <span className={cartTotal >= 499 ? "text-em-700 font-semibold" : "text-ink-900 font-semibold tab-nums"}>
                    {cartTotal >= 499 ? "FREE 🎉" : "₹" + (49).toFixed(0)}
                  </span>
                </div>
                {cartTotal < 499 && (
                  <div className="text-xs text-ink-400 bg-ink-50 rounded-xl px-3 py-2">
                    Add ₹{499 - cartTotal} more for free delivery
                    <div className="mt-1.5 h-1.5 bg-ink-200 rounded-full overflow-hidden">
                      <div className="h-full bg-em-500 rounded-full transition-all duration-500" style={{ width: `${Math.min(100, (cartTotal / 499) * 100)}%` }}/>
                    </div>
                  </div>
                )}
                <div className="flex items-center justify-between font-bold text-base pt-1 border-t border-ink-100">
                  <span className="text-ink-900">Total</span>
                  <span className="text-em-700 tab-nums">₹{cartTotal >= 499 ? cartTotal : cartTotal + 49}</span>
                </div>
                <Btn variant="primary" size="lg" className="w-full justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>
                  </svg>
                  Proceed to Checkout
                </Btn>
                <p className="text-center text-xs text-ink-400">Same-day delivery · 100% fresh guarantee</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

window.Cart = Cart;
