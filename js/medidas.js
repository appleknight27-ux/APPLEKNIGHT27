/* ============================================================
   MEDIDAS DE CADA MODELO
   Las usan el comparador y la ficha del producto.
   Son datos oficiales de Apple (apple.com/iphone/compare).

   - El nombre debe ser igual al de productos.js.
   - alto, ancho y grosor van en milímetros; pantalla, en pulgadas.
   - Si agregas un modelo en productos.js y no lo pones aquí,
     se vende igual, solo que no aparece en el comparador.
   ============================================================ */

const MEDIDAS = {
  "iPhone 17":         { alto: 149.6, ancho: 71.5, grosor: 7.95, pantalla: 6.3, chip: "A19" },
  "iPhone 17 Air":     { alto: 156.2, ancho: 74.7, grosor: 5.64, pantalla: 6.5, chip: "A19 Pro" },
  "iPhone 17 Pro":     { alto: 150.0, ancho: 71.9, grosor: 8.75, pantalla: 6.3, chip: "A19 Pro" },
  "iPhone 17 Pro Max": { alto: 163.4, ancho: 78.0, grosor: 8.75, pantalla: 6.9, chip: "A19 Pro" },
  "iPhone 16":         { alto: 147.6, ancho: 71.6, grosor: 7.80, pantalla: 6.1, chip: "A18" },
  "iPhone 16 Plus":    { alto: 160.9, ancho: 77.8, grosor: 7.80, pantalla: 6.7, chip: "A18" },
  "iPhone 16 Pro":     { alto: 149.6, ancho: 71.5, grosor: 8.25, pantalla: 6.3, chip: "A18 Pro" },
  "iPhone 16 Pro Max": { alto: 163.0, ancho: 77.6, grosor: 8.25, pantalla: 6.9, chip: "A18 Pro" },
  "iPhone 15":         { alto: 147.6, ancho: 71.6, grosor: 7.80, pantalla: 6.1, chip: "A16" },
  "iPhone 15 Plus":    { alto: 160.9, ancho: 77.8, grosor: 7.80, pantalla: 6.7, chip: "A16" },
  "iPhone 15 Pro":     { alto: 146.6, ancho: 70.6, grosor: 8.25, pantalla: 6.1, chip: "A17 Pro" },
  "iPhone 15 Pro Max": { alto: 159.9, ancho: 76.7, grosor: 8.25, pantalla: 6.7, chip: "A17 Pro" },
  "iPhone 14":         { alto: 146.7, ancho: 71.5, grosor: 7.80, pantalla: 6.1, chip: "A15" },
  "iPhone 14 Plus":    { alto: 160.8, ancho: 78.1, grosor: 7.80, pantalla: 6.7, chip: "A15" },
  "iPhone 14 Pro":     { alto: 147.5, ancho: 71.5, grosor: 7.85, pantalla: 6.1, chip: "A16" },
  "iPhone 14 Pro Max": { alto: 160.7, ancho: 77.6, grosor: 7.85, pantalla: 6.7, chip: "A16" },
  "iPhone 13":         { alto: 146.7, ancho: 71.5, grosor: 7.65, pantalla: 6.1, chip: "A15" },
  "iPhone 13 Pro":     { alto: 146.7, ancho: 71.5, grosor: 7.65, pantalla: 6.1, chip: "A15" },
  "iPhone 13 Pro Max": { alto: 160.8, ancho: 78.1, grosor: 7.65, pantalla: 6.7, chip: "A15" },
};
