// Ilustración vectorial por categoría. Si el producto tiene `imagen`, se muestra esa foto.
export default function DeviceArt({ categoria, linea, imagen, nombre }) {
  if (imagen) return <img src={imagen} alt={nombre} />;
  const c = linea === "Futurista" ? "#ff2a2a" : "#22e6f5";
  const a = linea === "Futurista" ? "#22e6f5" : "#ff2a2a";
  const line = { fill: "none", stroke: c, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" };
  const acc = { ...line, stroke: a, strokeWidth: 2 };
  const body = { fill: c, fillOpacity: 0.12, stroke: c, strokeWidth: 2.5, strokeLinejoin: "round" };
  const art = {
    Celulares: (<>
      <rect x="43" y="6" width="34" height="78" rx="7" {...body} />
      <rect x="48" y="14" width="24" height="56" rx="2" {...acc} />
      <path d="M52 28h16M52 36h10M52 44h14" {...acc} />
      <line x1="55" y1="77" x2="65" y2="77" {...line} />
    </>),
    Tablets: (<>
      <rect x="22" y="12" width="76" height="66" rx="6" {...body} />
      <rect x="29" y="19" width="62" height="52" rx="2" {...acc} />
      <path d="M36 30h26M36 38h40M36 46h18" {...acc} />
      <circle cx="60" cy="15.5" r="1.3" fill={c} />
    </>),
    Laptops: (<>
      <rect x="26" y="10" width="68" height="46" rx="3" {...body} />
      <rect x="31" y="15" width="58" height="36" rx="1" {...acc} />
      <path d="M36 26h22M36 33h34" {...acc} />
      <path d="M14 62h92l-6 10H20z" {...body} />
      <line x1="50" y1="67" x2="70" y2="67" {...line} />
    </>),
    "Audífonos": (<>
      <path d="M28 56V50a32 32 0 0 1 64 0v6" {...line} />
      <rect x="20" y="52" width="16" height="26" rx="6" {...body} />
      <rect x="84" y="52" width="16" height="26" rx="6" {...body} />
      <path d="M28 60v10M92 60v10" {...acc} />
    </>),
    Relojes: (<>
      <path d="M46 6h28l3 19H43zM43 65h34l-3 19H46z" {...body} />
      <rect x="38" y="24" width="44" height="42" rx="11" {...body} />
      <circle cx="60" cy="45" r="13" {...acc} />
      <path d="M60 38v7l5 3" {...acc} />
    </>),
    Accesorios: (<>
      <rect x="10" y="24" width="100" height="44" rx="5" {...body} />
      <path d="M18 34h84M18 44h84M18 54h84" {...acc} strokeDasharray="6 4" />
      <path d="M36 62h48" {...line} />
    </>),
  };
  return <svg viewBox="0 0 120 90" role="img" aria-label={nombre}>{art[categoria]}</svg>;
}
