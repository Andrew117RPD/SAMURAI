import { useEffect, useState } from "react";
import { useApp } from "../context";
export default function Cart() {
  const { cart, cartOpen, setCartOpen, removeFromCart, clearCart, total } = useApp();
  const [paid, setPaid] = useState(null);
  useEffect(() => { if (cart.length) setPaid(null); }, [cart]);
  const comprar = () => { setPaid(total); clearCart(); };
  const vaciar = () => { clearCart(); setPaid(null); };
  return (
    <aside className={"sidebar cart" + (cartOpen ? " open" : "")}>
      <h2>Carrito</h2>
      {paid !== null && !cart.length && <p className="ok">¡Compra realizada! Total pagado: ${paid}. Gracias por elegir Samurai.</p>}
      {paid === null && !cart.length && <p>Tu carrito está vacío. Agrega un dispositivo desde la tienda.</p>}
      {cart.map((i) => (
        <div className="item" key={i.id}>
          <span>{i.nombre} × {i.qty}</span><b>${i.precio * i.qty}</b>
          <button className="red" onClick={() => removeFromCart(i.id)}>Quitar</button>
        </div>
      ))}
      <p className="price">Total: ${total}</p>
      <div className="row">
        <button disabled={!cart.length} onClick={comprar}>Comprar</button>
        <button className="red" disabled={!cart.length} onClick={vaciar}>Vaciar</button>
        <button onClick={() => setCartOpen(false)}>Cerrar</button>
      </div>
    </aside>
  );
}
