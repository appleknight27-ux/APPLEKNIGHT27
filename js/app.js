/* ============================================================
   CÓMO FUNCIONA LA PÁGINA
   1. Utilidades
   2. Equipos y estantes del catálogo
   3. Portada, presupuesto, filtros y guardados
   4. Ficha del producto y WhatsApp
   5. Comparador de tamaños
   6. Rueda de fotos y video
   Los productos y precios están en productos.js.
   Las medidas de cada modelo están en medidas.js.
   ============================================================ */
{
  /* ---------- 1. Utilidades ---------- */
  const el = (id) => document.getElementById(id);
  const muro = el("muro"), ficha = el("ficha"), buscar = el("buscar"), orden = el("orden");
  const NOMBRE_ESTADO = { openbox: "Open box", sellado: "Sellado" };
  const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;

  for (const p of PRODUCTOS) p.id = p.foto.replace(".webp", "");
  const buscarProducto = (id) => PRODUCTOS.find((p) => p.id === id);

  const soles = (n) => "S/\u00a0" + n.toLocaleString("en-US");
  const seguro = (t) => String(t).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const enlaceWhatsApp = (mensaje) => "https://wa.me/" + NEGOCIO.whatsapp + "?text=" + encodeURIComponent(mensaje.replace(/\u00a0/g, " "));

  // Hace un cambio con animación si el navegador lo permite.
  function animar(cambio, alTerminar = () => {}) {
    if (!document.startViewTransition || sinMovimiento) { cambio(); alTerminar(); return; }
    const t = document.startViewTransition(cambio);
    t.ready.catch(() => {});
    t.finished.then(alTerminar, alTerminar);
  }

  /* ---------- 2. Tarjetas y muro ---------- */
  const filtro = { estado: "todos", serie: "todos", monto: Infinity };
  const estadoVisible = () => (filtro.estado === "sellado" ? "sellado" : "openbox");
  const precioDesde = (p, estado) => Math.min(...Object.values(p[estado] || p.openbox));

  // La mayor capacidad que entra en el presupuesto, o la primera si no hay límite.
  function capacidadQueAlcanza(p, estado) {
    const capacidades = Object.keys(p[estado]);
    if (filtro.monto === Infinity) return capacidades[0];
    return capacidades.filter((c) => p[estado][c] <= filtro.monto).pop() || capacidades[0];
  }

  // Una línea por cada estado que se vende: "Open box desde S/ 3,300".
  function textoPrecio(p) {
    const estados = ["openbox", "sellado"].filter((e) => p[e] && (e === filtro.estado || !["openbox", "sellado"].includes(filtro.estado)));
    return estados.filter((e) => precioDesde(p, e) <= filtro.monto).map((e) => {
      if (filtro.monto === Infinity) return `${NOMBRE_ESTADO[e]} desde ${soles(precioDesde(p, e))}`;
      const c = capacidadQueAlcanza(p, e);
      return `${NOMBRE_ESTADO[e]} de ${c.replace(" ", "\u00a0")} por ${soles(p[e][c])}`;
    });
  }

  const icono = (nombre) => `<svg aria-hidden="true"><use href="#i-${nombre}"/></svg>`;
  const botonGuardar = (p) => `<button type="button" class="guardar" data-guardar="${p.id}"
    aria-pressed="${guardados.has(p.id)}" aria-label="Guardar ${seguro(p.nombre)}">${icono("corazon")}</button>`;

  // Alto de cada iPhone comparado con el más alto, para mostrarlos a escala.
  const ALTO_MAYOR = Math.max(...Object.values(MEDIDAS).map((m) => m.alto));
  const escala = (p) => (MEDIDAS[p.nombre]?.alto || ALTO_MAYOR) / ALTO_MAYOR;

  // Las fotos que están más abajo cargan recién cuando el cliente se acerca a ellas.
  const foto = (p, despues) => `<img src="img/${seguro(p.foto)}" alt="" width="680" height="1040"${despues ? ' loading="lazy"' : ""}>`;

  function tarjeta(p, despues = true) {
    return `<article class="equipo" data-id="${p.id}">
      <button type="button" data-abrir="${p.id}">
        <span class="foto" style="--alto:${escala(p)}">${foto(p, despues)}</span>
        <span class="texto"><b>${seguro(p.nombre)}</b>${textoPrecio(p).map((t) => `<span>${seguro(t)}</span>`).join("")}</span>
      </button>${botonGuardar(p)}</article>`;
  }

  function dibujar() {
    ajustarBarra();
    const palabras = buscar.value.toLowerCase().split(/\s+/).filter(Boolean);
    const lista = PRODUCTOS.filter((p) =>
      (filtro.estado === "todos" || (filtro.estado === "guardados" ? guardados.has(p.id) : p[filtro.estado])) &&
      (filtro.serie === "todos" || String(p.serie) === filtro.serie) &&
      precioDesde(p, estadoVisible()) <= filtro.monto &&
      palabras.every((t) => p.nombre.toLowerCase().includes(t)));

    if (orden.value !== "serie") {
      const signo = orden.value === "menor" ? 1 : -1;
      lista.sort((a, b) => signo * (precioDesde(a, estadoVisible()) - precioDesde(b, estadoVisible())));
    }
    // Un estante por serie. Si se ordena por precio, todos van en uno solo.
    const series = orden.value === "serie" ? [...new Set(lista.map((p) => p.serie))] : lista.length ? [null] : [];
    muro.innerHTML = series.map((s) => `<div class="estante">${s ? `<h3>Serie ${s}</h3>` : ""}
      <div class="equipos">${lista.filter((p) => !s || p.serie === s).map((p) => tarjeta(p)).join("")}</div></div>`).join("");
    el("cuantos").textContent = lista.length === 1 ? "1 modelo" : lista.length + " modelos";
    el("total").textContent = guardados.size || "";
    dibujarPresupuesto();

    const pie = el("pie-muro");
    if (!lista.length) {
      const vacio = filtro.estado === "guardados" && !guardados.size;
      pie.innerHTML = `<p>${vacio ? "Toca el corazón de un iPhone para guardarlo aquí." : !palabras.length && filtro.monto !== Infinity ? `Con ${soles(filtro.monto)} no hay equipos con estos filtros.` : "No hay modelos con esa búsqueda."}</p>
        <button type="button" class="boton" id="limpiar">Ver todos los modelos</button>`;
    } else if (filtro.estado === "guardados") {
      const mensaje = "Hola Apple Knight, me interesan estos equipos: " + lista.map((p) => p.nombre).join(", ") + ". ¿Cuáles están disponibles?";
      pie.innerHTML = `<p>¿No te decides? Te ayudamos a elegir.</p>
        <a class="boton" href="${seguro(enlaceWhatsApp(mensaje))}" target="_blank" rel="noopener">Enviar mi lista por WhatsApp</a>`;
    } else pie.innerHTML = "";
  }

  // Vuelve a dibujar y hace que los equipos se deslicen a su nuevo lugar.
  const nombrar = (si) => { for (const t of muro.querySelectorAll(".equipo")) t.style.viewTransitionName = si ? "t-" + t.dataset.id : ""; };
  function redibujar() {
    nombrar(true);
    animar(() => { dibujar(); nombrar(true); }, () => nombrar(false));
  }

  /* ---------- 3. Portada, presupuesto, filtros y guardados ---------- */
  // La barra va del equipo más barato al precio inicial más alto del estado elegido.
  // Se ajusta sola si cambias los precios.
  const monto = el("monto"), vitrina = el("vitrina");
  monto.step = 100;

  function ajustarBarra() {
    const iniciales = PRODUCTOS.filter((p) => p[estadoVisible()]).map((p) => precioDesde(p, estadoVisible()));
    const minimo = Math.floor(Math.min(...iniciales) / 100) * 100, maximo = Math.ceil(Math.max(...iniciales) / 100) * 100;
    monto.min = Math.min(minimo, filtro.monto);
    monto.max = maximo;
    monto.value = Math.min(filtro.monto, maximo);
    filtro.monto = montoElegido();
    el("monto-min").textContent = soles(Number(monto.min));
  }

  // Lee la barra. En el extremo derecho no hay límite.
  const montoElegido = () => (monto.value === monto.max ? Infinity : Number(monto.value));

  function dibujarPresupuesto() {
    const tope = montoElegido();
    const estado = estadoVisible();
    const recorrido = monto.max - monto.min;
    const modelos = PRODUCTOS.filter((p) => p[estado]).sort((a, b) => precioDesde(a, estado) - precioDesde(b, estado) || a.serie - b.serie);
    if (vitrina.dataset.estado !== estado) ponerVitrina(modelos, estado, recorrido);

    const alcanza = modelos.filter((p) => precioDesde(p, estado) <= tope);
    // Se quedan de pie los que alcanzan; el más completo de ellos sobresale.
    for (const d of vitrina.children) {
      const dentro = precioDesde(buscarProducto(d.dataset.abrir), estado) <= tope;
      d.classList.toggle("alcanza", dentro);
      d.classList.toggle("tope", tope !== Infinity && d.dataset.abrir === alcanza.at(-1)?.id);
    }

    const texto = tope === Infinity ? "Sin límite" : soles(tope);
    el("monto-texto").textContent = texto;
    el("alcance").textContent = tope === Infinity
      ? "Mueve la barra y verás qué iPhone te alcanza."
      : !alcanza.length ? "Con ese monto todavía no hay equipos en este estado. Sube un poco la barra."
      : alcanza.length === 1 ? `Te alcanza para el ${alcanza[0].nombre}.`
      : `Te alcanza para ${alcanza.length} modelos, hasta el ${alcanza.at(-1).nombre}.`;
    monto.setAttribute("aria-valuetext", texto);
    monto.style.setProperty("--lleno", ((monto.value - monto.min) / recorrido) * 100 + "%");
    el("quitar-monto").hidden = tope === Infinity;
    el("quitar-monto").innerHTML = `Hasta ${texto} ${icono("cerrar")}`;
    el("ver-alcance").textContent = tope === Infinity || !alcanza.length ? "Ver catálogo" : alcanza.length === 1 ? "Ver el modelo" : `Ver los ${alcanza.length} modelos`;
    el("quitar-monto").setAttribute("aria-label", `Quitar el límite de ${texto}`);
  }

  // Pone los iPhone detrás del mostrador, cada uno cerca del lugar de su precio en la barra.
  function ponerVitrina(modelos, estado, recorrido) {
    const minimo = Math.min(0.6 / modelos.length, 0.1);
    const lugares = modelos.map((p) => (precioDesde(p, estado) - monto.min) / recorrido);
    for (let i = 1; i < lugares.length; i++) lugares[i] = Math.max(lugares[i], lugares[i - 1] + minimo);
    const ajuste = Math.max(1, lugares.at(-1));
    vitrina.dataset.estado = estado;
    vitrina.innerHTML = modelos.map((p, i) => `<div data-abrir="${p.id}" class="alcanza" style="--x:${(lugares[i] / ajuste).toFixed(3)};--n:${i};--alto:${escala(p)}">
      <img src="img/mini/${seguro(p.foto)}" data-grande="img/${seguro(p.foto)}" alt="" draggable="false"></div>`).join("");
    // Si un modelo nuevo no tiene foto en img/mini, usa la foto grande.
    for (const i of vitrina.querySelectorAll("img")) i.addEventListener("error", () => { i.src = i.dataset.grande; }, { once: true });
  }

  // Mientras arrastra suben y bajan los iPhone; al soltar, cambia el catálogo.
  monto.addEventListener("input", dibujarPresupuesto);
  monto.addEventListener("change", () => { filtro.monto = montoElegido(); anotarFiltros(); redibujar(); });

  function quitarMonto() { filtro.monto = Infinity; }

  // Los guardados quedan en el navegador de cada cliente.
  function leerGuardados() {
    try { return JSON.parse(localStorage.getItem("ak-guardados")) || []; } catch { return []; }
  }
  const guardados = new Set(leerGuardados().filter(buscarProducto));

  function guardar(id) {
    guardados.has(id) ? guardados.delete(id) : guardados.add(id);
    try { localStorage.setItem("ak-guardados", JSON.stringify([...guardados])); } catch { /* sin memoria disponible */ }
    for (const b of document.querySelectorAll(`[data-guardar="${id}"]`)) b.setAttribute("aria-pressed", guardados.has(id));
    el("total").textContent = guardados.size || "";
    if (filtro.estado === "guardados") ficha.open ? dibujar() : redibujar();
  }

  // Si el cliente ya bajó, vuelve al inicio del muro para ver el resultado.
  function subirAlMuro() {
    const inicio = el("filtros").parentElement.offsetTop;
    if (scrollY > inicio) scrollTo({ top: inicio, behavior: "instant" });
  }

  // Los filtros quedan en la dirección (por ejemplo, index.html?estado=sellado&serie=17),
  // así puedes compartir por WhatsApp o Instagram justo lo que quieres mostrar.
  function anotarFiltros() {
    const datos = new URLSearchParams();
    if (filtro.estado !== "todos" && filtro.estado !== "guardados") datos.set("estado", filtro.estado);
    if (filtro.serie !== "todos") datos.set("serie", filtro.serie);
    if (filtro.monto !== Infinity) datos.set("hasta", filtro.monto);
    if (orden.value !== "serie") datos.set("orden", orden.value);
    const texto = datos.toString();
    try { history.replaceState(history.state, "", location.pathname + (texto ? "?" + texto : "") + location.hash); } catch { /* vista sin historial */ }
  }

  function leerFiltros() {
    const datos = new URLSearchParams(location.search);
    for (const nombre of ["estado", "serie"]) {
      const opcion = [...el("filtros").elements[nombre]].find((o) => o.value === datos.get(nombre));
      if (opcion) { opcion.checked = true; filtro[nombre] = opcion.value; }
    }
    if ([...orden.options].some((o) => o.value === datos.get("orden"))) orden.value = datos.get("orden");
    if (Number(datos.get("hasta")) > 0) filtro.monto = Number(datos.get("hasta"));
  }

  el("filtros").addEventListener("change", (ev) => {
    if (ev.target.type === "radio") filtro[ev.target.name] = ev.target.value;
    anotarFiltros();
    subirAlMuro();
    redibujar();
  });
  el("filtros").addEventListener("submit", (ev) => ev.preventDefault());
  buscar.addEventListener("input", () => {
    subirAlMuro();
    dibujar();
  });

  /* ---------- 4. Ficha del producto ---------- */
  let actual = null; // { p, estado, capacidad }

  function opciones(titulo, nombre, valores, elegido) {
    return `<fieldset><legend>${titulo}</legend>` + valores.map(([valor, texto]) =>
      `<label><input type="radio" name="${nombre}" value="${seguro(valor)}"${valor === elegido ? " checked" : ""}><span>${seguro(texto)}</span></label>`
    ).join("") + "</fieldset>";
  }

  function datosFicha() {
    const { p, estado, capacidad } = actual;
    const precios = p[estado];
    const mensaje = `Hola Apple Knight, me interesa el ${p.nombre} de ${capacidad} (${NOMBRE_ESTADO[estado]}) a ${soles(precios[capacidad])}. ¿Está disponible?`;
    const nota = estado === "sellado"
      ? `Cerrado de fábrica. Color: ${p.colorSellado}.`
      : "Como nuevo, con la caja abierta. Consulta los colores disponibles.";
    return `<h2 id="ficha-nombre">${seguro(p.nombre)}</h2>
      <p class="precio">${soles(precios[capacidad])}</p>
      ${opciones("Estado", "f-estado", ["openbox", "sellado"].filter((e) => p[e]).map((e) => [e, NOMBRE_ESTADO[e]]), estado)}
      ${opciones("Capacidad", "f-capacidad", Object.keys(precios).map((c) => [c, c]), capacidad)}
      <p class="nota">${seguro(nota)}</p>
      ${medidasFicha(p)}
      <div class="acciones"><a class="boton" href="${seguro(enlaceWhatsApp(mensaje))}" target="_blank" rel="noopener">Pedir por WhatsApp</a>${botonGuardar(p)}</div>`;
  }

  function medidasFicha(p) {
    const m = MEDIDAS[p.nombre];
    if (!m) return "";
    return `<dl><div><dt>Pantalla</dt><dd>${m.pantalla}″</dd></div><div><dt>Chip</dt><dd>${seguro(m.chip)}</dd></div>
      <div><dt>Grosor</dt><dd>${m.grosor} mm</dd></div></dl>
      <button type="button" class="enlace" data-comparar="${p.id}">Comparar su tamaño con otro</button>`;
  }

  // Los cuatro modelos con precio más parecido.
  function parecidos(p) {
    const base = precioDesde(p, "openbox");
    return PRODUCTOS.filter((x) => x !== p)
      .sort((a, b) => Math.abs(precioDesde(a, "openbox") - base) - Math.abs(precioDesde(b, "openbox") - base)).slice(0, 4);
  }

  function mostrarFicha(p) {
    const estado = p[estadoVisible()] ? estadoVisible() : "openbox";
    actual = { p, estado, capacidad: capacidadQueAlcanza(p, estado) };
    ficha.innerHTML = `<button type="button" class="cerrar" aria-label="Cerrar">${icono("cerrar")}</button>
      <p class="oculto" role="status" id="aviso-precio"></p>
      <div class="ficha"><div class="foto" style="background:${seguro(p.fondo)}"><img src="img/${seguro(p.foto)}" alt="${seguro(p.nombre)}" width="680" height="1040"></div><div class="datos">${datosFicha()}</div></div>
      <div class="mas"><h3>También te puede gustar</h3><div class="equipos">${parecidos(p).map((x) => tarjeta(x)).join("")}</div></div>`;
    if (!ficha.open) ficha.showModal();
    ficha.scrollTop = 0;
  }

  // Cada iPhone tiene su propia dirección (por ejemplo, index.html#iphone-15):
  // sirve para compartirlo y para que el botón Atrás del celular cierre la ficha.
  function anotarDireccion(id) {
    try { history[ficha.open ? "replaceState" : "pushState"]({ ficha: true }, "", "#" + id); } catch { /* vista sin historial */ }
  }
  const productoDeLaDireccion = () => buscarProducto(location.hash.slice(1));
  addEventListener("popstate", () => {
    const p = productoDeLaDireccion();
    if (p && p !== actual?.p) abrir(p);
    else if (!p) ocultarFicha();
  });

  function cerrar() {
    if (history.state?.ficha) return history.back(); // popstate cierra la ficha
    try { history.replaceState(null, "", location.pathname + location.search); } catch { /* vista sin historial */ }
    ocultarFicha();
  }

  // La foto de la tarjeta crece hasta convertirse en la foto de la ficha.
  function abrir(p, origen) {
    const desde = origen?.querySelector(".foto");
    if (desde) desde.style.viewTransitionName = "activa";
    animar(() => {
      if (desde) desde.style.viewTransitionName = "";
      mostrarFicha(p);
      ficha.querySelector(".ficha > .foto").style.viewTransitionName = "activa";
    }, () => { const f = ficha.querySelector(".ficha > .foto"); if (f) f.style.viewTransitionName = ""; });
  }

  function ocultarFicha() {
    if (!ficha.open) return;
    const destino = muro.querySelector(`[data-id="${actual.p.id}"] .foto`);
    ficha.querySelector(".ficha > .foto").style.viewTransitionName = "activa";
    animar(() => {
      ficha.close();
      ficha.innerHTML = "";
      actual = null;
      if (destino) destino.style.viewTransitionName = "activa";
    }, () => { if (destino) destino.style.viewTransitionName = ""; });
  }

  ficha.addEventListener("cancel", (ev) => { ev.preventDefault(); cerrar(); });
  ficha.addEventListener("change", (ev) => {
    const { name, value } = ev.target;
    if (name === "f-estado") {
      actual.estado = value;
      // Si esa capacidad no existe en el nuevo estado, usa la primera que haya.
      if (!(actual.capacidad in actual.p[value])) actual.capacidad = Object.keys(actual.p[value])[0];
    } else actual.capacidad = value;
    ficha.querySelector(".datos").innerHTML = datosFicha();
    el("aviso-precio").textContent = soles(actual.p[actual.estado][actual.capacidad]);
    [...ficha.querySelectorAll("input")].find((i) => i.name === name && i.value === value)?.focus();
  });

  // Los botones "Ver los open box" y "Ver los sellados" eligen ese filtro.
  function elegirEstado(estado) {
    const opcion = [...el("filtros").elements.estado].find((o) => o.value === estado);
    opcion.checked = true;
    filtro.estado = estado;
    quitarMonto();
    anotarFiltros();
    dibujar();
    el("catalogo").scrollIntoView();
  }

  // Todos los toques de la página pasan por aquí.
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("button, [data-abrir]");
    if (ev.target === ficha || b?.classList.contains("cerrar")) return cerrar();
    if (!b) return;
    if (b.dataset.guardar) guardar(b.dataset.guardar);
    else if (b.dataset.abrir) { anotarDireccion(b.dataset.abrir); abrir(buscarProducto(b.dataset.abrir), b); }
    else if (b.dataset.estado) elegirEstado(b.dataset.estado);
    else if (b.dataset.comparar) {
      compararCon(b.dataset.comparar);
      ficha.addEventListener("close", () => setTimeout(() => el("comparar").scrollIntoView(), 50), { once: true });
      cerrar();
    }
    else if (b.id === "quitar-monto") { quitarMonto(); anotarFiltros(); subirAlMuro(); redibujar(); }
    else if (b.id === "limpiar") {
      el("filtros").reset();
      buscar.value = "";
      filtro.estado = filtro.serie = "todos";
      quitarMonto();
      anotarFiltros();
      redibujar();
    }
  });

  /* ---------- 5. Comparador de tamaños ---------- */
  const modeloA = el("modelo-a"), modeloB = el("modelo-b");
  const comparables = PRODUCTOS.filter((p) => MEDIDAS[p.nombre]);
  for (const s of [modeloA, modeloB]) s.innerHTML = comparables.map((p) => `<option value="${p.id}">${seguro(p.nombre)}</option>`).join("");

  function silueta(p) {
    const m = MEDIDAS[p.nombre];
    const conMuesca = ["iPhone 13", "iPhone 13 Pro", "iPhone 13 Pro Max", "iPhone 14", "iPhone 14 Plus"].includes(p.nombre);
    return `<div class="par"><div class="silueta${conMuesca ? " muesca" : ""}" style="--alto:${m.alto / ALTO_MAYOR};--forma:${m.ancho / m.alto};--color:${seguro(p.fondo)}">
      <span>${m.pantalla}″</span></div><i class="canto" style="--alto:${m.alto / ALTO_MAYOR};--grueso:${m.grosor / ALTO_MAYOR}"></i></div>`;
  }

  // Frase corta con lo que cambia de un modelo a otro.
  function resumen(a, b) {
    if (a === b) return "Elige dos modelos distintos para ver la diferencia.";
    const ma = MEDIDAS[a.nombre], mb = MEDIDAS[b.nombre];
    const mm = Math.abs(ma.alto - mb.alto), precio = precioDesde(a, "openbox") - precioDesde(b, "openbox");
    if (mm >= 0.05 && precio !== 0 && (ma.alto > mb.alto) === (precio > 0)) {
      return `El ${(precio > 0 ? a : b).nombre} es ${mm.toFixed(1)} mm más alto y cuesta ${soles(Math.abs(precio))} más.`;
    }
    const tamano = mm < 0.05 ? "Miden lo mismo de alto" : `El ${(ma.alto > mb.alto ? a : b).nombre} es ${mm.toFixed(1)} mm más alto`;
    const costo = precio === 0 ? "cuestan igual" : `el ${(precio > 0 ? a : b).nombre} cuesta ${soles(Math.abs(precio))} más`;
    return `${tamano} y ${costo}.`;
  }

  function dibujarComparador() {
    if (comparables.length < 2) { el("comparar").hidden = true; return; }
    const a = buscarProducto(modeloA.value), b = buscarProducto(modeloB.value);
    const ma = MEDIDAS[a.nombre], mb = MEDIDAS[b.nombre];
    const filas = [
      ["Pantalla", ma.pantalla + "″", mb.pantalla + "″"],
      ["Alto y ancho", `${ma.alto} × ${ma.ancho} mm`, `${mb.alto} × ${mb.ancho} mm`],
      ["Grosor", ma.grosor + " mm", mb.grosor + " mm"],
      ["Chip", ma.chip, mb.chip],
      ["Open box desde", soles(precioDesde(a, "openbox")), soles(precioDesde(b, "openbox"))],
    ];
    el("siluetas").innerHTML = silueta(a) + silueta(b);
    el("diferencias").innerHTML = `<p>${seguro(resumen(a, b))}</p>
      <table><thead><tr><td></td><th scope="col">${seguro(a.nombre)}</th><th scope="col">${seguro(b.nombre)}</th></tr></thead>
      <tbody>${filas.map(([t, x, y]) => `<tr><th scope="row">${t}</th><td>${seguro(x)}</td><td>${seguro(y)}</td></tr>`).join("")}</tbody></table>
      <div class="ver">${[...new Set([a, b])].map((p) => `<button type="button" class="boton" data-abrir="${p.id}">Ver ${seguro(p.nombre)}</button>`).join("")}</div>`;
  }

  // Pone un modelo a la izquierda y, si coincide con el otro, cambia el de la derecha.
  function compararCon(id) {
    modeloA.value = id;
    if (modeloB.value === id) modeloB.value = comparables.find((p) => p.id !== id).id;
    dibujarComparador();
  }
  modeloA.addEventListener("change", dibujarComparador);
  modeloB.addEventListener("change", dibujarComparador);

  // El mismo iPhone en los dos estados, con sus precios de hoy.
  function dibujarEjemplo() {
    const p = PRODUCTOS.filter((x) => x.sellado).sort((a, b) => b.serie - a.serie)
      .find((x) => Object.keys(x.openbox).some((c) => x.sellado[c] > x.openbox[c]));
    if (!p) { el("ejemplo").hidden = true; return; }
    const c = Object.keys(p.openbox).find((x) => p.sellado[x] > p.openbox[x]);
    el("ejemplo").textContent = `Por ejemplo, el ${p.nombre} de ${c.replace(" ", "\u00a0")} cuesta ${soles(p.openbox[c])} open box y ${soles(p.sellado[c])} sellado.`;
  }

  /* ---------- 6. Rueda de fotos y video ---------- */
  // Gira sola una foto cada 3 segundos hasta que el cliente la toca o la pausa.
  function armarRueda() {
    const rueda = el("rueda"), disco = el("disco"), pausa = el("pausa");
    const fotos = [...disco.children], paso = 360 / fotos.length;
    let turno = 0, parada = sinMovimiento, aLaVista = false, arrastre = null;

    disco.style.setProperty("--total", fotos.length);
    fotos.forEach((f, i) => f.style.setProperty("--i", i));

    function girar(nuevo) {
      turno = nuevo;
      const cual = ((turno % fotos.length) + fotos.length) % fotos.length;
      disco.style.setProperty("--giro", -turno * paso + "deg");
      el("pie-rueda").textContent = fotos[cual].querySelector("figcaption").textContent;
      fotos.forEach((f, i) => f.setAttribute("aria-hidden", i !== cual));
    }
    function pausar(si) {
      parada = si;
      pausa.innerHTML = icono(si ? "girar" : "pausa");
      pausa.setAttribute("aria-label", si ? "Girar la rueda" : "Pausar la rueda");
      el("pie-rueda").setAttribute("aria-live", si ? "polite" : "off");
    }

    rueda.addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (b?.dataset.girar) { pausar(true); girar(turno + Number(b.dataset.girar)); }
      else if (b === pausa) { pausar(!parada); if (!parada) girar(turno + 1); }
    });
    rueda.addEventListener("keydown", (ev) => {
      const lado = { ArrowLeft: -1, ArrowRight: 1 }[ev.key];
      if (lado) { ev.preventDefault(); pausar(true); girar(turno + lado); }
    });

    // Arrastrar con el dedo o el mouse: la rueda sigue la mano y se acomoda al soltar.
    rueda.addEventListener("pointerdown", (ev) => {
      if (ev.target.closest("button") || ev.button) return;
      pausar(true);
      arrastre = { x: ev.clientX, grados: 0, radio: fotos[0].offsetWidth * 2.2 };
      rueda.setPointerCapture(ev.pointerId);
    });
    rueda.addEventListener("pointermove", (ev) => {
      if (!arrastre) return;
      disco.classList.add("libre");
      arrastre.grados = ((ev.clientX - arrastre.x) / arrastre.radio) * 57.3;
      disco.style.setProperty("--giro", -turno * paso + arrastre.grados + "deg");
    });
    const soltar = () => {
      if (!arrastre) return;
      const fotosGiradas = arrastre.grados / paso;
      arrastre = null;
      disco.classList.remove("libre");
      girar(turno - (Math.abs(fotosGiradas) > 0.15 ? Math.sign(fotosGiradas) * Math.max(1, Math.round(Math.abs(fotosGiradas))) : 0));
    };
    rueda.addEventListener("pointerup", soltar);
    rueda.addEventListener("pointercancel", soltar);

    girar(0);
    pausar(parada);
    new IntersectionObserver(([x]) => { aLaVista = x.isIntersecting; }, { threshold: 0.35 }).observe(rueda);
    setInterval(() => { if (!parada && aLaVista && !document.hidden && !ficha.open) girar(turno + 1); }, 3000);
  }

  // El video empieza cuando se ve y se detiene al salir. Si el cliente lo pausa, se queda en pausa.
  function armarVideo() {
    const video = el("video");
    let loPauso = sinMovimiento, saliendo = false;
    video.addEventListener("pause", () => { if (!saliendo) loPauso = true; saliendo = false; });
    video.addEventListener("play", () => { loPauso = false; });
    new IntersectionObserver(([x]) => {
      if (x.isIntersecting && !loPauso) video.play().catch(() => {});
      else if (!x.isIntersecting && !video.paused) { saliendo = true; video.pause(); }
    }, { threshold: 0.5 }).observe(video);
  }

  /* ---------- Inicio ---------- */
  leerFiltros();
  dibujar();
  if (comparables.length > 1) { modeloA.value = comparables[0].id; modeloB.value = comparables.at(-1).id; }
  if (comparables.some((p) => p.id === "iphone-17-pro-max")) modeloB.value = "iphone-17-pro-max";
  dibujarComparador();
  dibujarEjemplo();
  armarRueda();
  armarVideo();
  // Los iPhone suben a la vitrina la primera vez que el cliente llega a ella.
  new IntersectionObserver(([x], vigia) => {
    if (!x.isIntersecting) return;
    vigia.disconnect();
    vitrina.classList.add("llega");
    setTimeout(() => vitrina.classList.remove("llega"), 1800);
  }).observe(vitrina);
  if (productoDeLaDireccion()) abrir(productoDeLaDireccion());

  // En el celular, el menú se cierra al elegir una sección.
  for (const a of el("menu").querySelectorAll("a")) a.addEventListener("click", () => { if (el("menu").matches(":popover-open")) el("menu").hidePopover(); });
}
