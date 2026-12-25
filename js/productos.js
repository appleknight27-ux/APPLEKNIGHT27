/* ============================================================
   TUS PRODUCTOS
   Aquí cambias precios y modelos. No necesitas tocar otro archivo.

   - Cada bloque { ... } es un modelo.
   - "openbox" y "sellado" llevan la capacidad y su precio en soles.
     Escribe el precio sin coma: 1400, no 1,400.
   - Si no vendes un modelo sellado, simplemente no pongas "sellado".
   - "foto" es el nombre del archivo dentro de la carpeta img.
   - "fondo" es el color de la tarjeta.
   - "alto" es la forma: 1 es cuadrada, 1.5 es alargada.
   - "detalle: true" muestra la foto de cerca, sobre las cámaras.
   ============================================================ */

const NEGOCIO = {
  whatsapp: "51987074195", // 51 es el código de Perú
};

const PRODUCTOS = [
  // ---------- iPhone 17 ----------
  { nombre: "iPhone 17", serie: 17, foto: "iphone-17.webp",
    fondo: "#cfe3c8", alto: 1.3,
    openbox: { "256 GB": 3300, "512 GB": 3600, "1 TB": 3900 },
    sellado: { "256 GB": 3500, "512 GB": 4000 }, colorSellado: "Verde" },
  { nombre: "iPhone 17 Air", serie: 17, foto: "iphone-17-air.webp",
    fondo: "#f5e4c6", alto: 1.5,
    openbox: { "256 GB": 3300, "512 GB": 3600, "1 TB": 3900 },
    sellado: { "256 GB": 4100, "512 GB": 4600, "1 TB": 5300 }, colorSellado: "Light Gold" },
  { nombre: "iPhone 17 Pro", serie: 17, foto: "iphone-17-pro.webp",
    fondo: "#b9cdf0", alto: 1.15, detalle: true,
    openbox: { "256 GB": 4100, "512 GB": 4400, "1 TB": 4800 },
    sellado: { "256 GB": 4600, "512 GB": 5100 }, colorSellado: "Azul Marino" },
  { nombre: "iPhone 17 Pro Max", serie: 17, foto: "iphone-17-pro-max.webp",
    fondo: "#e3e4e8", alto: 1.45,
    openbox: { "256 GB": 4400, "512 GB": 4900, "1 TB": 5300 },
    sellado: { "256 GB": 5000, "512 GB": 5800, "1 TB": 6800, "2 TB": 8300 }, colorSellado: "Blanco Silver" },

  // ---------- iPhone 16 ----------
  { nombre: "iPhone 16", serie: 16, foto: "iphone-16.webp",
    fondo: "#c9d2ff", alto: 1.5,
    openbox: { "128 GB": 2500, "256 GB": 2700, "512 GB": 2900 },
    sellado: { "128 GB": 2800 }, colorSellado: "Azul Ultramar" },
  { nombre: "iPhone 16 Plus", serie: 16, foto: "iphone-16-plus.webp",
    fondo: "#ffd0e2", alto: 1.2, detalle: true,
    openbox: { "128 GB": 2800, "256 GB": 3000, "512 GB": 3200 },
    sellado: { "256 GB": 3100 }, colorSellado: "Rosado" },
  { nombre: "iPhone 16 Pro", serie: 16, foto: "iphone-16-pro.webp",
    fondo: "#dcd7d0", alto: 1.4,
    openbox: { "128 GB": 3000, "256 GB": 3200, "512 GB": 3400 } },
  { nombre: "iPhone 16 Pro Max", serie: 16, foto: "iphone-16-pro-max.webp",
    fondo: "#ccd6de", alto: 1.3,
    openbox: { "256 GB": 3600, "512 GB": 3800, "1 TB": 4100 } },

  // ---------- iPhone 15 ----------
  { nombre: "iPhone 15", serie: 15, foto: "iphone-15.webp",
    fondo: "#ffd9d6", alto: 1.35,
    openbox: { "128 GB": 2200, "256 GB": 2400, "512 GB": 2600 } },
  { nombre: "iPhone 15 Plus", serie: 15, foto: "iphone-15-plus.webp",
    fondo: "#dcedcf", alto: 1.5,
    openbox: { "128 GB": 2400, "256 GB": 2600, "512 GB": 2800 } },
  { nombre: "iPhone 15 Pro", serie: 15, foto: "iphone-15-pro.webp",
    fondo: "#e6dfd4", alto: 1.1, detalle: true,
    openbox: { "128 GB": 2600, "256 GB": 2800, "512 GB": 3000 } },
  { nombre: "iPhone 15 Pro Max", serie: 15, foto: "iphone-15-pro-max.webp",
    fondo: "#d8e0ec", alto: 1.4,
    openbox: { "256 GB": 3200, "512 GB": 3500, "1 TB": 3800 } },

  // ---------- iPhone 14 ----------
  { nombre: "iPhone 14", serie: 14, foto: "iphone-14.webp",
    fondo: "#d0e5f8", alto: 1.45,
    openbox: { "128 GB": 1600, "256 GB": 1800, "512 GB": 2000 } },
  { nombre: "iPhone 14 Plus", serie: 14, foto: "iphone-14-plus.webp",
    fondo: "#e4d9fa", alto: 1.3,
    openbox: { "128 GB": 1800, "256 GB": 2000, "512 GB": 2200 } },
  { nombre: "iPhone 14 Pro", serie: 14, foto: "iphone-14-pro.webp",
    fondo: "#cdbfe8", alto: 1.5,
    openbox: { "128 GB": 2000, "256 GB": 2200, "512 GB": 2400 } },
  { nombre: "iPhone 14 Pro Max", serie: 14, foto: "iphone-14-pro-max.webp",
    fondo: "#f6dfb4", alto: 1.15, detalle: true,
    openbox: { "128 GB": 2500, "256 GB": 2700, "512 GB": 2900 } },

  // ---------- iPhone 13 ----------
  { nombre: "iPhone 13", serie: 13, foto: "iphone-13.webp",
    fondo: "#ffcfd9", alto: 1.4,
    openbox: { "128 GB": 1400, "256 GB": 1700, "512 GB": 2000 } },
  { nombre: "iPhone 13 Pro", serie: 13, foto: "iphone-13-pro.webp",
    fondo: "#bcd0e8", alto: 1.35,
    openbox: { "128 GB": 1850, "256 GB": 2050, "512 GB": 2250 } },
  { nombre: "iPhone 13 Pro Max", serie: 13, foto: "iphone-13-pro-max.webp",
    fondo: "#f2d7a0", alto: 1.45,
    openbox: { "128 GB": 2200, "256 GB": 2400, "512 GB": 2600 } },
];
