import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loadProducts } from "./api";
import { FALLBACK } from "./catalog";

const StoreContext = createContext(null);
const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(FALLBACK);
  const [cart, setCart] = useState(() => read("cp-cart", []));
  const [wish, setWish] = useState(() => read("cp-wish", []));
  const [user, setUser] = useState(() => read("cp-user", null));
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    loadProducts().then(setProducts);
  }, []);
  useEffect(() => localStorage.setItem("cp-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("cp-wish", JSON.stringify(wish)), [wish]);
  useEffect(() => localStorage.setItem("cp-user", JSON.stringify(user)), [user]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(notify._t);
    notify._t = window.setTimeout(() => setToast(""), 2200);
  };

  const value = useMemo(() => {
    const count = cart.reduce((n, line) => n + line.qty, 0);
    const total = cart.reduce((n, line) => n + line.price * line.qty, 0);
    const bySlug = (slug) => products.find((p) => p.slug === slug);
    return {
      products,
      bySlug,
      cart,
      count,
      total,
      wish,
      user,
      setUser,
      cartOpen,
      setCartOpen,
      menuOpen,
      setMenuOpen,
      toast,
      notify,
      toggleWish(slug) {
        setWish((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]));
      },
      add(product, qty = 1) {
        setCart((lines) => {
          const found = lines.find((l) => l.slug === product.slug);
          if (found) return lines.map((l) => (l.slug === product.slug ? { ...l, qty: l.qty + qty } : l));
          return [...lines, { slug: product.slug, name: product.name, price: product.price, imageUrl: product.imageUrl, qty }];
        });
        setCartOpen(true);
      },
      setQty(slug, qty) {
        setCart((lines) => (qty <= 0 ? lines.filter((l) => l.slug !== slug) : lines.map((l) => (l.slug === slug ? { ...l, qty } : l))));
      },
      clear() {
        setCart([]);
      },
    };
  }, [products, cart, wish, user, cartOpen, menuOpen, toast]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}
