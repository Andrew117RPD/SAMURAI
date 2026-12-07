import { useEffect, useState } from "react";
import { useApp } from "../context";
import { getProducts, categorias } from "../data";
import Card from "./Card";
import DeviceArt from "./DeviceArt";
const PER_PAGE = 10;
export default function Projects() {
  const { addToCart } = useApp();
  const [all, setAll] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState("");
  const [q, setQ] = useState("");
  const [applied, setApplied] = useState({ cat: "", q: "" });
  const [page, setPage] = useState(1);
  const [sel, setSel] = useState(null);
  useEffect(() => { getProducts().then((d) => { setAll(d); setLoading(false); }); }, []);
  const list = all.filter((p) =>
    (!applied.cat || p.categoria === applied.cat) &&
    p.nombre.toLowerCase().includes(applied.q.toLowerCase()));
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const shown = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const filtrar = () => { setApplied({ cat, q }); setPage(1); };
  const limpiar = () => { setCat(""); setQ(""); setApplied({ cat: "", q: "" }); setPage(1); };
  return (
    <>
      <h1>Tienda</h1>
      <div className="filters">
        <select value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">Todas las categorías</option>
          {categorias.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input placeholder="Buscar por nombre" value={q} onChange={(e) => setQ(e.target.value)} />
        <button onClick={filtrar}>Filtrar</button>
        <button className="red" onClick={limpiar}>Limpiar filtros</button>
      </div>
      {loading ? <p>Cargando catálogo...</p> : (
        <div className="grid">{shown.map((p) => <Card key={p.id} p={p} onSelect={setSel} />)}</div>
      )}
      {!loading && !list.length && <p>No hay productos con esos filtros. Prueba con otra categoría o limpia los filtros.</p>}
      <div className="row">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>Anterior</button>
        <span>Página {page} de {pages}</span>
        <button disabled={page === pages} onClick={() => setPage(page + 1)}>Siguiente</button>
      </div>
      <aside className={"sidebar" + (sel ? " open" : "")}>
        {sel && (<>
          <h2>{sel.nombre}</h2>
          <div className="thumb"><DeviceArt {...sel} /></div>
          <p><b>Marca:</b> {sel.marca}</p><p><b>Categoría:</b> {sel.categoria}</p>
          <p><b>Línea:</b> {sel.linea}</p><p><b>Precio:</b> ${sel.precio}</p>
          <p><b>Stock:</b> {sel.stock}</p><p><b>Calificación:</b> {sel.calificacion} / 5</p>
          <p><b>Descripción:</b> {sel.descripcion}</p>
          <div className="row">
            <button onClick={() => addToCart(sel)}>Agregar al carrito</button>
            <button className="red" onClick={() => setSel(null)}>Cerrar</button>
          </div>
        </>)}
      </aside>
    </>
  );
}
