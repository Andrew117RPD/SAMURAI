import { useApp } from "../context";
import DeviceArt from "./DeviceArt";
export default function Card({ p, onSelect, label = "Ver detalle" }) {
  const { addToCart } = useApp();
  return (
    <article className={"card" + (p.linea === "Futurista" ? " fut" : "")}>
      <div className="thumb"><DeviceArt {...p} /></div>
      <h3>{p.nombre}</h3>
      <p>{p.marca} · {p.categoria}</p>
      <p className="price">${p.precio}</p>
      <p>Stock: {p.stock}</p>
      <div className="row">
        <button onClick={() => onSelect(p)}>{label}</button>
        <button className="red" onClick={() => addToCart(p)}>Agregar</button>
      </div>
    </article>
  );
}
