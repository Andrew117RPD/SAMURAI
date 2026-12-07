import { useState } from "react";
const empty = { nombre: "", apellidos: "", correo: "", telefono: "", descripcion: "" };
const campos = [["nombre","Nombre","text"],["apellidos","Apellidos","text"],["correo","Correo","text"],["telefono","Teléfono","text"]];
const testimonios = [
  ["Laura M.", "Mi nuevo teléfono llegó en dos días. Excelente atención."],
  ["Carlos P.", "Buenos precios y asesoría real para elegir mi laptop."],
  ["Sofía R.", "Los audífonos suenan increíble. Volveré a comprar."],
  ["Diego T.", "Me ayudaron a cotizar equipos para mi oficina."],
  ["Valentina G.", "La tablet superó lo que esperaba. Muy recomendados."],
];
export default function Contact() {
  const [f, setF] = useState(empty);
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const change = (e) => {
    let { name, value } = e.target;
    if (name === "nombre" || name === "apellidos") value = value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g, "").slice(0, 20);
    if (name === "telefono") value = value.replace(/\D/g, "");
    setF({ ...f, [name]: value });
  };
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    Object.keys(f).forEach((k) => { if (!f[k].trim()) er[k] = "Campo obligatorio"; });
    if (f.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.correo)) er.correo = "Escribe un correo válido";
    setErr(er);
    if (!Object.keys(er).length) { setSent(true); setF(empty); }
  };
  return (
    <>
      <h1>Contacto</h1>
      {sent && <p className="ok">¡Gracias! Recibimos tu mensaje y te responderemos pronto.</p>}
      <form onSubmit={submit} noValidate>
        {campos.map(([k, l]) => (
          <label key={k}>{l}<input name={k} value={f[k]} onChange={change} />
            {err[k] && <span className="err">{err[k]}</span>}</label>
        ))}
        <label>Descripción del proyecto<textarea name="descripcion" rows="4" value={f.descripcion} onChange={change} />
          {err.descripcion && <span className="err">{err.descripcion}</span>}</label>
        <button type="submit">Enviar email</button>
      </form>
      <h2>Testimonios</h2>
      <div className="grid">{testimonios.map(([n, t]) => (<div className="card" key={n}><p>"{t}"</p><h3>{n}</h3></div>))}</div>
    </>
  );
}
