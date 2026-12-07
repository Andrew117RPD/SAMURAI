import { useApp } from "../context";
import Card from "./Card";
import { products } from "../data";
const destacados = products.filter((p) => [1, 5, 16, 23].includes(p.id));
const redes = [["Instagram", "https://instagram.com/"], ["X", "https://x.com/"], ["YouTube", "https://youtube.com/"]];
export default function Home() {
  const { setView } = useApp();
  return (
    <>
      <section className="hero">
        <div>
          <h1>WAKE THE F*CK UP, SAMURAI.</h1>
          <p>Smartphones, tablets, laptops y más. Dispositivos elegidos para aquellos Cyberpunks.</p>
          <div className="row">
            <button onClick={() => setView("projects")}>Ver productos</button>
            <button className="red" onClick={() => setView("contact")}>Contactar</button>
          </div>
        </div>
        <img src="/samurai.png" alt="Logo Samurai" />
      </section>
      <h2>Destacados</h2>
      <div className="grid">{destacados.map((p) => <Card key={p.id} p={p} label="Ver en tienda" onSelect={() => setView("projects")} />)}</div>
      <h2>Síguenos en redes</h2>
      <div className="row">{redes.map(([n, u]) => (<a key={n} className="btn" href={u} target="_blank" rel="noreferrer">{n}</a>))}</div>
    </>
  );
}
