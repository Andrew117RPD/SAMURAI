// Catálogo de ejemplo: línea Clásica (uso diario) + línea Futurista (estilo cyberpunk).
// Atributos: nombre, marca, categoría, línea, precio, stock, calificación y descripción.
const base = [
  ["Nova 12 5G","Voltix","Celulares","Clásica",499],["Nova 12 Lite","Voltix","Celulares","Clásica",329],
  ["Pixel Edge A5","Hexa","Celulares","Clásica",389],["Zenko Go 9","Zenko","Celulares","Clásica",199],
  ["Neuron X1","NeoByte","Celulares","Futurista",899],["Ronin Fold","NeoByte","Celulares","Futurista",1399],
  ["Glitch Pro 12","Zenko","Celulares","Futurista",999],
  ["Tab Study 10","Voltix","Tablets","Clásica",299],["Tab Study Mini","Voltix","Tablets","Clásica",219],
  ["Slate Pro 11","Hexa","Tablets","Clásica",549],["Oni Tab 11","NeoByte","Tablets","Futurista",749],
  ["Ghost Pad","Zenko","Tablets","Futurista",599],
  ["Book Office 14","Hexa","Laptops","Clásica",649],["Book Student 15","Voltix","Laptops","Clásica",549],
  ["Ultra Slim 13","Zenko","Laptops","Clásica",999],["Cyber Book 16","NeoByte","Laptops","Futurista",1999],
  ["Ronin Gamer","Hexa","Laptops","Futurista",2199],["Katana Air","Zenko","Laptops","Futurista",1299],
  ["Echo Buds","Zenko","Audífonos","Clásica",79],["Studio Over-Ear","Voltix","Audífonos","Clásica",129],
  ["Sport Pods","Hexa","Audífonos","Clásica",59],["Neon Headset","NeoByte","Audífonos","Futurista",199],
  ["Echo Max ANC","Zenko","Audífonos","Futurista",349],["Ghost Buds","NeoByte","Audífonos","Futurista",159],
  ["Chrono Fit","Voltix","Relojes","Clásica",99],["Chrono Watch","Voltix","Relojes","Futurista",279],
  ["Band Zero","Hexa","Relojes","Clásica",49],
  ["Cargador Rápido 65W","Hexa","Accesorios","Clásica",39],["Teclado Mecánico RGB","NeoByte","Accesorios","Futurista",129],
  ["Mouse Inalámbrico","Voltix","Accesorios","Clásica",25],["Visor AR","NeoByte","Accesorios","Futurista",899],
];
const spec = {
  Celulares: "pantalla AMOLED, cámara de alta resolución y batería para todo el día",
  Tablets: "pantalla amplia, ideal para estudiar, dibujar y ver contenido",
  Laptops: "procesador veloz y batería de larga duración para trabajar o jugar",
  Audífonos: "sonido nítido, micrófono integrado y conexión inalámbrica estable",
  Relojes: "seguimiento de actividad, notificaciones y resistencia al agua",
  Accesorios: "complemento práctico para sacarle más provecho a tus equipos",
};
const tono = {
  Clásica: "Confiable, sencillo y con garantía.",
  Futurista: "Diseño neón y tecnología de nueva generación.",
};
// Para usar una foto real: guarda el archivo en public/productos y agrégalo aquí, ej. "Nova 12 5G": "/productos/nova-12-5g.png"
const fotos = {};
export const products = base.map(([nombre, marca, categoria, linea, precio], i) => ({
  id: i + 1, imagen: fotos[nombre], nombre, marca, categoria, linea, precio,
  stock: (i * 7) % 25 + 3,
  calificacion: (3.8 + (i % 12) / 10).toFixed(1),
  descripcion: `${nombre} de ${marca}: ${spec[categoria]}. ${tono[linea]}`,
}));
export const categorias = [...new Set(products.map((p) => p.categoria))];
// Promesa que simula una petición a una API
export const getProducts = () => new Promise((res) => setTimeout(() => res(products), 600));
