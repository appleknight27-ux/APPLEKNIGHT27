# Tienda web de Apple Knight

## Cómo abrir la página

1. Entra a la carpeta `tienda-web`.
2. Haz doble clic en `index.html`. Se abre en tu navegador.
3. Si cambias un archivo, guárdalo y presiona F5 en el navegador para ver el cambio.

La página está solo en tu computadora. Todavía no está publicada en internet.

## Dónde está cada cosa

| Archivo | Para qué sirve | ¿Lo vas a tocar? |
|---|---|---|
| `js/productos.js` | Modelos, precios y número de WhatsApp de los pedidos | Sí, es el que más usarás |
| `js/medidas.js` | Tamaño, pantalla y chip de cada modelo | Solo si agregas un modelo |
| `index.html` | Los textos y el orden de las secciones | A veces |
| `css/estilos.css` | Colores, tamaños y letras. Los colores están al inicio | A veces |
| `js/app.js` | Hace funcionar la barra, el catálogo, la ficha, el comparador y la rueda | Mejor no |
| `js/secuencia.js` | Mueve el video con scroll "Así se abre un iPhone": elige la imagen según cuánto baja la persona | Mejor no |
| `img/secuencia/` | Las 120 imágenes de ese video, sacadas de `img/entrega-video.mp4`. No cambies sus nombres | No |
| `img/` | Las fotos de los iPhone, los accesorios, el logo y el video | Para cambiar fotos |
| `img/mini/` | Las mismas fotos de los iPhone en pequeño, para la portada | Solo si cambias una foto |
| `img/rueda/` | Las fotos de clientes y equipos de la rueda | Para cambiar fotos |
| `fuentes/` | La letra de la página (Archivo, gratuita) y su licencia | No |
| `admin/` | El panel de inventario, igual que antes | Se usa desde el navegador |
| `versiones/` | Copias completas para volver atrás | No las edites |
| `_sin-usar/` | Fotos y un video de la versión anterior que ya no salen en la página | Puedes borrarla |

## Qué cambió con el rediseño (2026-12-25)

**No cambió:** los precios. `js/productos.js` y `js/medidas.js` son copias exactas. También siguen los textos de la garantía, cómo comprar y Quiénes somos, los guardados, los filtros en la dirección y el pedido por WhatsApp.

1. **Portada.** La pregunta del presupuesto ahora abre la página. Tus 19 iPhone están de pie detrás de un mostrador, del más barato al más caro. Al mover la barra amarilla, los que no alcanzan bajan.
2. **Catálogo.** Un estante por serie, con los iPhone a escala entre ellos. Cada uno muestra su precio open box y sellado.
3. **¿Open box o sellado?** Sección nueva con dos fotos tuyas. El ejemplo de precios sale solo de `js/productos.js`.
4. **Comparador.** Además del frente, dibuja cada iPhone de costado para ver el grosor.
5. **Rueda de fotos.** Diez fotos de tu carpeta CAPCUT: cuatro de clientes y seis de equipos. Gira sola, se arrastra con el dedo y tiene botón de pausa.
6. **Quiénes somos.** El mismo texto y el mismo video. El video ahora tiene controles y empieza al llegar a él.
7. **Celular.** Hay un botón "Menú", que antes no existía. WhatsApp queda siempre arriba.
8. **Colores y letra.** Azul marino, celeste y un amarillo que toma la idea del rayo de tu logo.

## Cambios comunes, paso a paso

Para editar: clic derecho en el archivo, "Abrir con", Bloc de notas. Guarda con Ctrl + S.

**Cambiar un precio**
1. Abre `js/productos.js` y busca el modelo con Ctrl + F.
2. Cambia solo el número, sin coma: `3300`, no `3,300`.
3. Guarda y presiona F5 en la página. La barra de presupuesto se ajusta sola.
4. Si cambió tu precio más bajo, cambia también el `S/ 1,400` de la descripción, al inicio de `index.html`.

**Agregar un modelo**
1. Guarda su foto en `img/`, en formato `.webp` y sin fondo. La copia en `img/mini/` es opcional.
2. En `js/productos.js`, copia un bloque completo, desde `{ nombre:` hasta `},`. Pégalo debajo y cambia los datos. En esta versión, `alto` y `detalle` ya no se usan.
3. En `js/medidas.js`, agrega una línea con el mismo nombre. Si no lo haces, se vende igual, pero no sale en el comparador.
4. Si es de una serie nueva, por ejemplo la 18, agrega su botón en `index.html`: busca `name="serie"` y copia una línea.

**Agregar una foto a la rueda**
1. Guarda la foto en `img/rueda/`. Queda mejor vertical, de 600 x 800.
2. En `index.html`, busca `RUEDA DE FOTOS`, copia una línea `<figure>` completa y cambia el nombre de la foto y los dos textos.
3. Revisa que no se vean DNI, nombres ni guías de envío.

La rueda se ve mejor con 8 a 10 fotos. Si agregas una, quita otra.

**Cambiar el número de WhatsApp**
1. En `js/productos.js`, cambia el número de `whatsapp`. Empieza con 51 y va sin espacios.
2. En `index.html`, busca `987` con Ctrl + F y cambia todos los que aparezcan.

**Compartir solo una parte del catálogo**
Elige los filtros y copia la dirección. Por ejemplo, `index.html?estado=sellado&serie=17` abre solo los iPhone 17 sellados. Funcionará para tus clientes cuando la página esté publicada.

## Cómo volver a una versión anterior

Cada carpeta de `versiones/` es una página completa. Abre su `index.html` para verla.

- `2026-12-25-antes-del-diseno`: la página antes de este cambio.
- `2026-12-25-diseno`: la página con la barra de presupuesto y el comparador, antes de las mejoras para Google y de uso.
- `2026-12-25-antes-de-quienes-somos`: la página antes de agregar la sección "Quiénes somos".
- `2026-12-25-antes-del-admin`: la página antes de agregar el panel de inventario.
- `2026-12-25-antes-del-dinamismo-quienes-somos`: antes de agregar la cinta con frases.
- `2026-12-25-antes-de-videos-quienes-somos` y `2026-12-25-con-videos-y-accesorios`: antes y después del primer video y los accesorios.
- `2026-12-25-antes-de-videos-entrega`: antes de poner el video de entregas.
- `2026-12-25-antes-de-reestructurar`: la última página antes del rediseño, con su panel. **Es la que debes usar si quieres deshacer el rediseño.**
- `2026-12-25-reestructurada`: el rediseño, tal como lo aprobaste.

Para recuperar una, copia su contenido y pégalo en `tienda-web`, aceptando reemplazar.

Antes de un cambio grande, crea una carpeta con la fecha en `versiones/` y copia ahí `index.html`, `css`, `js`, `img` y `fuentes`.

## Panel de inventario (primera versión, 2026-12-25)

**Entrar**
1. Abre la carpeta `admin` y haz doble clic en `index.html`. Usa Chrome o Edge, siempre el mismo.
2. La primera vez, crea tu contraseña. Después solo la escribes.

**Usarlo**
- Los números de existencias que ves al inicio son inventados. El botón "Poner todo en cero" los borra para que escribas los tuyos.
- Para cambiar existencias, usa `+` y `−`, o escribe el número y presiona Enter.
- Para cambiar un precio, escríbelo y presiona Enter. Todo se guarda solo, y "Deshacer" regresa el último cambio.

**Lo que todavía no hace**
- Un precio cambiado en el panel no cambia en la tienda. Para eso, cámbialo también en `js/productos.js`. El filtro "Precio cambiado" muestra cuáles faltan.
- Los datos viven solo en ese navegador de esa computadora. Tus empleados no los ven desde otra. Si borras los datos del navegador, se pierden.
- La contraseña evita miradas casuales, pero no es seguridad real. No subas la carpeta `admin` a internet todavía.

**Guardar una copia**
Al terminar el día, presiona "Descargar copia". Baja un archivo `.json` con precios y existencias. "Cargar copia" lo recupera.

Las cuentas por empleado, los datos compartidos y la seguridad real llegan al conectar la base de datos (Supabase).

## Antes de publicar

- Pide permiso a cada persona que sale en la rueda y en el video.
- Cuando tengas tu dominio, faltan la dirección oficial, el mapa del sitio para Google y la foto que sale al compartir el enlace.
