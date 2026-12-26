/* ============================================================
   AÑO NUEVO: fuegos artificiales que forman el 2027
   y la aparición de los tres textos de Quiénes somos.
   El 2027 se oculta solo desde la fecha de FIN.
   ============================================================ */
{
  const NUMERO = "2027";
  const ANO_NUEVO = new Date("2027-01-01T00:00:00-05:00");   // hora de Perú
  const FIN = new Date("2027-02-01T00:00:00-05:00");
  const COLORES = ["#ffd76a", "#fff4d6", "#e8ecf5", "#c9a24a", "#ffffff"];

  const el = (id) => document.getElementById(id);
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Los tres textos aparecen al llegar a ellos ---------- */
  if (!quieto) {
    const vigia = new IntersectionObserver((vistos) => {
      for (const v of vistos) if (v.isIntersecting) { v.target.classList.remove("espera"); vigia.unobserve(v.target); }
    }, { threshold: 0.25 });
    for (const a of el("valores").children) { a.classList.add("espera"); vigia.observe(a); }
  }

  /* ---------- Cuenta para el año nuevo ---------- */
  function contar() {
    const dias = Math.ceil((ANO_NUEVO - Date.now()) / 864e5);
    el("cuenta").textContent = dias > 1 ? `Faltan ${dias} días para el ${NUMERO}` : dias === 1 ? `Falta 1 día para el ${NUMERO}` : `¡Feliz ${NUMERO}!`;
  }

  /* ---------- Fuegos artificiales ---------- */
  function armarFuegos() {
    const lienzo = el("cielo"), ctx = lienzo.getContext("2d"), numeros = el("numeros");
    const azar = (a, b) => a + Math.random() * (b - a);
    const frena = (t) => 1 - (1 - Math.min(1, t)) ** 3;
    const suave = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
    let ancho, alto, cifras = [], sueltos = [], inicio = 0, cuadro = 0, grosor = 2, enVista = false;

    // Busca los puntos que dibujan cada cifra, con la misma letra de la página.
    function medir() {
      const caja = lienzo.getBoundingClientRect(), zona = numeros.getBoundingClientRect();
      const nitidez = Math.min(devicePixelRatio || 1, 2);
      ancho = caja.width; alto = caja.height;
      lienzo.width = ancho * nitidez; lienzo.height = alto * nitidez;
      ctx.setTransform(nitidez, 0, 0, nitidez, 0, 0);

      const w = Math.round(zona.width), h = Math.round(zona.height);
      const molde = document.createElement("canvas");
      molde.width = w; molde.height = h;
      const m = molde.getContext("2d", { willReadFrequently: true });
      const letra = (px) => { m.font = `700 ${px}px Archivo, Arial, sans-serif`; };
      if ("fontStretch" in m) m.fontStretch = "expanded";
      letra(100);
      const tamano = Math.min(100 * w / m.measureText(NUMERO).width, h * 1.25);
      letra(tamano);
      m.textBaseline = "alphabetic";
      const izquierda = (w - m.measureText(NUMERO).width) / 2, base = h / 2 + tamano * 0.35;
      const salto = Math.max(4, w / 88);
      grosor = salto * 0.3;

      cifras = [...NUMERO].map((c, n) => {
        const x0 = izquierda + m.measureText(NUMERO.slice(0, n)).width, x1 = x0 + m.measureText(c).width;
        m.clearRect(0, 0, w, h);
        m.fillText(c, x0, base);
        const pixeles = m.getImageData(0, 0, w, h).data, chispas = [];
        for (let y = salto / 2; y < h; y += salto) for (let x = salto / 2; x < w; x += salto) {
          if (pixeles[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] < 130) continue;
          chispas.push({ x: x + zona.left - caja.left, y: y + zona.top - caja.top, angulo: azar(0, 6.283), fuerza: azar(0.25, 1), color: COLORES[Math.floor(azar(0, 4))], demora: azar(0, 0.35) });
        }
        return { x: (x0 + x1) / 2 + zona.left - caja.left, y: zona.top - caja.top + h / 2, radio: h * 0.85, sale: 0.35 + n * 0.32, chispas };
      });
    }

    function punto(x, y, r, color, brillo) {
      ctx.globalAlpha = brillo; ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
    }

    // El cohete sube dejando una estela.
    function cohete(f, t) {
      const y = (p) => alto * 0.8 + (f.y - alto * 0.8) * frena(p);
      ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.strokeStyle = COLORES[2];
      for (let i = 0; i < 6; i++) {
        const a = t - i * 0.03;
        if (a <= 0.03) break;
        ctx.globalAlpha = 0.9 - i * 0.15;
        ctx.beginPath(); ctx.moveTo(f.x, y(a)); ctx.lineTo(f.x, y(a - 0.03)); ctx.stroke();
      }
    }

    const SUBE = 0.75;
    function dibujar(t) {
      ctx.clearRect(0, 0, ancho, alto);
      let sigue = false;
      for (const f of cifras) {
        const s = t - f.sale;
        if (s < 0) { sigue = true; continue; }
        if (s < SUBE) { cohete(f, s / SUBE); sigue = true; continue; }
        const e = s - SUBE;
        if (e < 2.6) sigue = true;
        for (const c of f.chispas) {
          // Primero estalla y luego cada chispa va a su lugar en la cifra.
          const abre = frena(e / 0.8) * f.radio * c.fuerza, llega = suave((e - 0.55 - c.demora) / 1.2);
          const bx = f.x + Math.cos(c.angulo) * abre, by = f.y + Math.sin(c.angulo) * abre + e * e * 14;
          punto(bx + (c.x - bx) * llega, by + (c.y - by) * llega, grosor, c.color, 1);
        }
      }
      for (const f of sueltos) {
        const s = t - f.sale;
        if (s < 0) { sigue = true; continue; }
        if (s < SUBE) { cohete(f, s / SUBE); sigue = true; continue; }
        const e = (s - SUBE) / 1.7;
        if (e >= 1) continue;
        sigue = true;
        for (const c of f.chispas) {
          const d = frena(e) * f.radio * c.fuerza;
          punto(f.x + Math.cos(c.angulo) * d, f.y + Math.sin(c.angulo) * d + e * e * 46, grosor * (1 - e * 0.5), c.color, (1 - e) * 0.85);
        }
      }
      ctx.globalAlpha = 1;
      return sigue;
    }

    function paso(ahora) {
      inicio ||= ahora;
      cuadro = dibujar((ahora - inicio) / 1000) ? requestAnimationFrame(paso) : 0;
    }
    function lanzar() {
      cancelAnimationFrame(cuadro);
      medir();
      // Otros cuatro estallidos alrededor, que se apagan solos.
      const zona = cifras[0].y;
      sueltos = [0.08, 0.36, 0.62, 0.95].map((lugar, i) => {
        const color = COLORES[i % 3];
        return { x: ancho * lugar, y: zona * azar(0.7, 1.5), radio: azar(70, 120), sale: 1.5 + i * 0.4,
          chispas: Array.from({ length: 54 }, (_, k) => ({ angulo: k * 0.1164, fuerza: k % 2 ? 1 : 0.6, color })) };
      });
      inicio = 0;
      cuadro = requestAnimationFrame(paso);
    }
    const mostrarFijo = () => { cancelAnimationFrame(cuadro); cuadro = 0; sueltos = []; medir(); dibujar(99); };

    // Cada cierto tiempo, mientras se ve la sección, estalla un fuego nuevo en un lugar al azar.
    function estallido() {
      const t = (performance.now() - inicio) / 1000;
      const k = Math.floor(azar(0, 3));
      sueltos = sueltos.filter((f) => t - f.sale < 4);
      sueltos.push({ x: ancho * azar(0.1, 0.9), y: alto * azar(0.12, 0.55), radio: azar(60, 125), sale: t,
        chispas: Array.from({ length: 60 }, (_, j) => ({ angulo: j * 0.1047, fuerza: j % 2 ? 1 : 0.55, color: COLORES[(k + j) % COLORES.length] })) });
      if (!cuadro) cuadro = requestAnimationFrame(paso);
    }
    setInterval(() => { if (enVista && !quieto && !document.hidden && cuadro !== null) estallido(); }, 2400);
    new IntersectionObserver(([x]) => { enVista = x.isIntersecting; }, { threshold: 0.2 }).observe(lienzo);

    // Si cambia el tamaño de la pantalla, el 2027 se vuelve a acomodar.
    let visto = false, anterior = 0;
    new ResizeObserver(() => {
      const ahora = numeros.clientWidth;
      if (visto && ahora !== anterior) mostrarFijo();
      else if (visto && !cuadro) mostrarFijo();
      anterior = ahora;
    }).observe(lienzo.parentElement);

    document.fonts.load("700 40px Archivo", NUMERO).catch(() => {}).then(() => {
      if (quieto) { visto = true; mostrarFijo(); return; }
      el("lanzar").hidden = false;
      el("lanzar").addEventListener("click", lanzar);
      new IntersectionObserver(([x], vigia) => {
        if (!x.isIntersecting) return;
        vigia.disconnect(); anterior = numeros.clientWidth; visto = true; lanzar();
      }, { threshold: 0.3 }).observe(numeros);
    });
  }

  if (Date.now() >= FIN) el("luces").hidden = true;
  else { contar(); armarFuegos(); }
}
