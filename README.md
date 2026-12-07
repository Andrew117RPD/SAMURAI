# Samurai — Tienda de dispositivos tecnológicos

Proyecto final de **Interfaces en React**. Samurai es una tienda en línea de dispositivos tecnológicos (celulares, tablets, laptops, audífonos, relojes y accesorios) con dos líneas: **Clásica**, para el uso diario, y **Futurista**, con estética Cyberpunk. El diseño usa la paleta cian, rojo y negro de la banda Samurai de *Cyberpunk 2077*.

## 1. Descripción de las vistas

| Vista | Descripción |
|---|---|
| **Inicio** | Presentación de la marca: banner a todo el ancho con la imagen de Samurai, dos botones de acción (ver tienda y contactar), cuatro productos destacados y enlaces a las redes sociales. |
| **Tienda** | Catálogo de 31 productos en tarjetas, con paginación de 10 por página, filtros por categoría y nombre, y un panel lateral con el detalle completo del producto. |
| **Contacto** | Formulario para contactar a la tienda o pedir un proyecto nuevo, con validaciones, mensaje de agradecimiento y testimonios de clientes. |
| **Carrito** (panel) | Panel lateral accesible desde cualquier vista: lista los productos agregados, su total y permite comprar, quitar, vaciar o cerrar. |

El **navbar** con el logo (que lleva al inicio) y el **footer** están presentes en todas las vistas, y un **reproductor de música** de fondo flota en la esquina inferior izquierda.

## 2. Requerimientos por vista

**Inicio**
- Banner de presentación a todo el ancho.
- Navbar para navegar entre vistas y header con el logo de la marca.
- Dos botones de call to action: *Ver productos* y *Contactar*.
- Mínimo 2 redes sociales (se muestran 3).
- Footer con información de resumen de la tienda.

**Tienda**
- La lista carga inicialmente los 10 primeros productos y el resto se alcanza con la paginación.
- Cada producto es una tarjeta con 5 atributos: nombre, marca, categoría, precio y stock.
- Cada tarjeta tiene un botón que carga la información completa (8 atributos: nombre, marca, categoría, línea, precio, stock, calificación y descripción) en un sidebar.
- Filtro por dos atributos: categoría (selector) y nombre (texto libre), con los botones *Filtrar* y *Limpiar filtros*.
- Cada producto se puede agregar al carrito.

**Contacto**
- Campos obligatorios: nombre, apellidos, correo, teléfono y descripción del proyecto.
- Nombre y apellidos aceptan solo letras, con un máximo de 20 caracteres.
- El correo se valida con una expresión regular y el teléfono solo acepta números.
- Mensaje de agradecimiento al enviar el formulario correctamente.
- 5 testimonios de clientes.

**Carrito y música (transversales)**
- El carrito respeta el stock disponible de cada producto, calcula el total y permite comprar (muestra la confirmación y vacía el carrito).
- La música de fondo se puede pausar, silenciar y ajustar de volumen.

## 3. Características de las partes del sistema

- **Tecnologías:** React 18, Vite 5 y CSS puro. Las tipografías (Orbitron y Rajdhani) se cargan desde Google Fonts.
- **`src/main.jsx` y `src/App.jsx`:** punto de entrada y selección de la vista activa según el estado global.
- **`src/context.jsx` (`useContext`):** estado global compartido: vista activa, carrito (agregar, quitar, vaciar, cantidad y total) y apertura del panel del carrito.
- **`src/data.js`:** catálogo de ejemplo (arreglo de objetos) y la función `getProducts()`, que devuelve una **Promesa** que simula una petición a una API.
- **`src/components/Projects.jsx` (Tienda):** carga los datos con `useEffect`, maneja filtros, paginación y producto seleccionado con `useState`.
- **`src/components/Card.jsx` y `DeviceArt.jsx`:** componentes reutilizables que reciben el producto por **props**. `DeviceArt` dibuja una ilustración vectorial por categoría, o la foto del producto si se define en `src/data.js`.
- **`src/components/Home.jsx`, `Contact.jsx`:** vistas de Inicio y Contacto. El formulario controla cada campo con estado y valida en los eventos `onChange` y `onSubmit`.
- **`src/components/Navbar.jsx`, `Footer.jsx`, `Cart.jsx`:** navegación con logo, pie de página y panel del carrito.
- **`src/components/MusicPlayer.jsx`:** reproductor de fondo con la API de iframe de YouTube; empieza con el primer clic del usuario porque los navegadores bloquean el sonido automático.
- **`public/`:** imágenes del logo y del banner.
- **Conceptos de JavaScript aplicados:** funciones, arreglos y objetos (`map`, `filter`, `find`, `reduce`), gestión de eventos y promesas.

## 4. Puesta en funcionamiento

**Requisitos:** Node.js 18 o superior y conexión a internet (para las tipografías y la música).

```bash
git clone https://github.com/Andrew117RPD/SAMURAI.git
cd SAMURAI
npm install
npm run dev
```

1. Abre `http://localhost:5173/` en el navegador.
2. Haz clic en cualquier parte de la página para que empiece la música de fondo.
3. Para generar la versión de producción: `npm run build` (la salida queda en `dist/`).