// Root app — composes all sections, manages global state

const { useState, useCallback, useEffect } = React;

function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Sync dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Persist dark mode
  useEffect(() => {
    const saved = localStorage.getItem("cm-dark");
    if (saved === "1") setDark(true);
  }, []);
  useEffect(() => {
    localStorage.setItem("cm-dark", dark ? "1" : "0");
  }, [dark]);

  const addToCart = useCallback(function(product) {
    setCart(function(prev) {
      var existing = prev.find(function(i) { return i.id === product.id; });
      if (existing) {
        return prev.map(function(i) {
          return i.id === product.id ? Object.assign({}, i, { qty: i.qty + 1 }) : i;
        });
      }
      return prev.concat([Object.assign({}, product, { qty: 1 })]);
    });
  }, []);

  const removeFromCart = useCallback(function(id) {
    setCart(function(prev) { return prev.filter(function(i) { return i.id !== id; }); });
  }, []);

  const updateQty = useCallback(function(id, qty) {
    if (qty <= 0) {
      setCart(function(prev) { return prev.filter(function(i) { return i.id !== id; }); });
    } else {
      setCart(function(prev) {
        return prev.map(function(i) {
          return i.id === id ? Object.assign({}, i, { qty: qty }) : i;
        });
      });
    }
  }, []);

  var cartCount = cart.reduce(function(s, i) { return s + i.qty; }, 0);
  var cartTotal = cart.reduce(function(s, i) { return s + i.price * i.qty; }, 0);

  var ctx = {
    cart: cart,
    cartOpen: cartOpen,
    dark: dark,
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    updateQty: updateQty,
    toggleCart: function() { setCartOpen(function(p) { return !p; }); },
    toggleDark: function() { setDark(function(p) { return !p; }); },
    cartCount: cartCount,
    cartTotal: cartTotal,
  };

  return (
    <AppContext.Provider value={ctx}>
      <Loader onDone={function() { setLoaded(true); }} />
      <div style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.4s" }}>
        <Nav />
        <main>
          <Hero />
          <Categories />
          <Products />
          <Offers />
          <Local />
          <Why />
          <AppPromo />
          <Testimonials />
        </main>
        <Footer />
        <Cart />
      </div>
    </AppContext.Provider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  React.createElement(App, null)
);
