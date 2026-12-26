/* ============================================================
   VIDEO CON SCROLL: al bajar la página, el iPhone sale de su caja.
   Son 120 imágenes en img/secuencia/ (000.webp a 119.webp), sacadas
   de img/entrega-video.mp4. Aquí se elige cuál se ve según el scroll.
   Si la persona pidió menos movimiento en su equipo (en Windows: "Efectos
   de animación" apagado), queda la foto fija y un botón para verlo moverse.
   ============================================================ */
"use strict";
{
  const TOTAL = 120;
  const INICIOS = [0, 26, 54, 84];   // imagen en la que empieza cada paso del texto

  const seccion = document.getElementById("abrir");
  const lienzo = seccion.querySelector("canvas");
  const pasos = [...seccion.querySelectorAll("li")];
  const ctx = lienzo.getContext("2d");
  const fotos = new Array(TOTAL);    // solo guarda las que ya cargaron
  const menosMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
  const boton = document.getElementById("mover-video");

  // Si la persona tocó el botón, se recuerda su elección en este navegador.
  let loPidio = false;
  try { loPidio = localStorage.getItem("video-scroll") === "si"; } catch {}
  const seMueve = () => !menosMovimiento.matches || loPidio;

  let actual = 0, cuadro = 0, dibujada = -1, pasoActivo = -1, pidiendo = false;

  // Carga por partes: primero 1 de cada 8 imágenes y luego las que van en medio.
  // Así la secuencia ya funciona con pocas y se vuelve más fluida sola.
  function cargar() {
    if (pidiendo) return;
    pidiendo = true;
    const ahorra = navigator.connection?.saveData;
    const cola = [];
    for (const salto of ahorra ? [8, 4] : [8, 4, 2, 1])
      for (let i = 0; i < TOTAL; i += salto) if (!cola.includes(i)) cola.push(i);
    const siguiente = () => {
      const i = cola.shift();
      if (i === undefined) return;
      const foto = new Image();
      foto.onload = () => { fotos[i] = foto; dibujada = -1; mover(); siguiente(); };
      foto.onerror = siguiente;      // si una falla, se usa la más cercana
      foto.src = `img/secuencia/${String(i).padStart(3, "0")}.webp`;
    };
    for (let k = 0; k < 6; k++) siguiente();
  }

  // La imagen cargada más cercana, sin salirse del paso que se está contando.
  function cercana(i) {
    const desde = INICIOS.findLast((n) => n <= i);
    const hasta = INICIOS.find((n) => n > i) ?? TOTAL;
    for (let d = 0; d < TOTAL; d++) {
      if (i - d >= desde && fotos[i - d]) return i - d;
      if (i + d < hasta && fotos[i + d]) return i + d;
    }
    return -1;
  }

  // Avance de 0 a 1 mientras la sección está fija en la pantalla.
  function avance() {
    const caja = seccion.getBoundingClientRect(), fijo = seccion.firstElementChild;
    const arriba = parseFloat(getComputedStyle(fijo).top) || 0;
    const p = (arriba - caja.top) / (caja.height - fijo.offsetHeight);
    return Math.min(1, Math.max(0, p));
  }

  function pintar() {
    cuadro = 0;
    const p = avance();
    // Un respiro al inicio y al final, para que se vean la primera y la última imagen.
    const meta = Math.min(1, Math.max(0, (p - 0.04) / 0.88)) * (TOTAL - 1);
    actual += (meta - actual) * 0.22;
    if (Math.abs(meta - actual) < 0.4) actual = meta;
    const i = Math.round(actual);

    const foto = cercana(i);
    if (foto >= 0 && foto !== dibujada) {
      ctx.drawImage(fotos[foto], 0, 0, lienzo.width, lienzo.height);
      dibujada = foto;
      seccion.classList.add("lista");
    }
    const paso = INICIOS.findLastIndex((n) => n <= i);
    if (paso !== pasoActivo) {
      pasoActivo = paso;
      pasos.forEach((li, k) => li.classList.toggle("ahora", k === paso));
    }
    seccion.style.setProperty("--p", (actual / (TOTAL - 1)).toFixed(3));
    if (actual !== meta) mover();
  }
  function mover() { if (!cuadro && seMueve()) cuadro = requestAnimationFrame(pintar); }

  // Las imágenes se piden recién cuando la sección está cerca.
  const cerca = new IntersectionObserver(([x]) => { if (x.isIntersecting) cargar(); }, { rootMargin: "60% 0px" });

  function preparar() {
    const activa = seMueve();
    boton.hidden = !menosMovimiento.matches;
    boton.textContent = activa ? "Dejar la foto fija" : "Ver el video al bajar";
    seccion.classList.toggle("activa", activa);
    if (activa) { cerca.observe(seccion); mover(); } else cerca.disconnect();
  }
  boton.addEventListener("click", () => {
    loPidio = !loPidio;
    try { localStorage.setItem("video-scroll", loPidio ? "si" : "no"); } catch {}
    preparar();
    seccion.scrollIntoView({ behavior: "instant" });
  });
  addEventListener("scroll", mover, { passive: true });
  addEventListener("resize", mover);
  menosMovimiento.addEventListener("change", preparar);
  preparar();
}
