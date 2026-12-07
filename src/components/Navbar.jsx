import { useApp } from "../context";
const items = [["home","Inicio"],["projects","Tienda"],["contact","Contacto"]];
export default function Navbar() {
  const { view, setView, count, setCartOpen } = useApp();
  return (
    <header className="hdr">
      <a className="logo-link" href="/" aria-label="Samurai, ir al inicio" onClick={(e) => { e.preventDefault(); setView("home"); }}>
        <img src="/logo.png" alt="Samurai" />
      </a>
      <nav>
        {items.map(([k, t]) => (
          <button key={k} className={view === k ? "on" : ""} onClick={() => setView(k)}>{t}</button>
        ))}
        <button className="red" onClick={() => setCartOpen(true)}>Carrito ({count})</button>
      </nav>
    </header>
  );
}
