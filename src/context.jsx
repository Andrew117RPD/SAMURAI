import { createContext, useContext, useState } from "react";
const Ctx = createContext();
export const useApp = () => useContext(Ctx);
export function AppProvider({ children }) {
  const [view, setView] = useState("home");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const addToCart = (p) => setCart((c) => {
    const found = c.find((i) => i.id === p.id);
    if (!found) return [...c, { ...p, qty: 1 }];
    return c.map((i) => (i.id === p.id && i.qty < p.stock ? { ...i, qty: i.qty + 1 } : i));
  });
  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const clearCart = () => setCart([]);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.qty * i.precio, 0);
  const value = { view, setView, cart, cartOpen, setCartOpen, addToCart, removeFromCart, clearCart, count, total };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
