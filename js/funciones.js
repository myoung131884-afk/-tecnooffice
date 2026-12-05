/* ===== DISTRIMAX – funciones.js =====
   Catálogo, buscador por texto, favoritos, carrito (LocalStorage),
   formularios de beneficios, vista de detalle y facturación al pagar. */

const ITBMS = 0.07;                       // impuesto de Panamá (7 %)
const CLAVE_CARRITO = "Distrimax";
const CLAVE_FAVS = "Distrimax_favs";
const CLAVE_ULTIMA_COMPRA = "Distrimax_ultima_compra";

const CATEGORIAS = [
  { id: "audio",          nombre: "Audio",          color: "#e87718" },
  { id: "almacenamiento", nombre: "Almacenamiento", color: "#1c5fb5" },
  { id: "accesorios",     nombre: "Accesorios",     color: "#9c6a3b" },
  { id: "computadoras",   nombre: "Computadoras",   color: "#2f7d4a" },
  { id: "oficina",        nombre: "Oficina",        color: "#0e5a63" }
];

// ===== CATÁLOGO: edita aquí nombre, precio y descripción de cada foto =====
//   audio 01-10 · accesorios 11-20 · computadoras 21-30 · almacenamiento 31-40 · oficina 41-50
const BASE_IMG = { audio: 1, accesorios: 11, computadoras: 21, almacenamiento: 31, oficina: 41 };
const BASE_ID  = { audio: 100, almacenamiento: 200, accesorios: 300, computadoras: 400, oficina: 500 };
const imgCat = (cat, n) => `imagenes/${cat}/imagen${String(BASE_IMG[cat] + n - 1).padStart(2, "0")}.jpg`;

const DESC_CAT = {
  audio: "Producto de audio para disfrutar de un sonido claro, ideal para música, videollamadas y entretenimiento.",
  almacenamiento: "Solución de almacenamiento para guardar, respaldar y transportar tu información de forma segura.",
  accesorios: "Accesorio tecnológico práctico que mejora el uso de tu computadora y tus dispositivos.",
  computadoras: "Equipo informático para trabajo, estudio y entretenimiento con buen rendimiento.",
  oficina: "Artículo de oficina funcional y resistente para mantener tu espacio de trabajo organizado."
};

const CATALOGO = {
  audio: [
    ["Audífonos inalámbricos con estuche de carga", 24.99, 32.00, "Audífonos inalámbricos tipo earbuds con estuche de carga. Compactos, cómodos y sin cables para música y llamadas."],
    ["Auricular Bluetooth con micrófono y base", 49.99, null, "Auricular inalámbrico con micrófono y base de carga. Ideal para llamadas, atención al cliente y trabajo remoto."],
    ["Audífonos gamer inalámbricos RGB", 44.99, null, "Audífonos de diadema con micrófono e iluminación RGB. Cómodos para jugar, estudiar y trabajar."],
    ["Bocinas 2.0 de escritorio USB", 19.99, null, "Par de bocinas de escritorio con control de volumen y conexión por cable USB. Sonido claro para tu computadora."],
    ["Bocinas de escritorio Dell", 22.50, null, "Par de bocinas Dell de diseño compacto, ideales para escritorio y oficina."],
    ["Mini bocinas RGB lila", 17.99, 22.00, "Mini bocinas de diseño redondo en color lila con luces RGB y cable USB. Perfectas para tu escritorio."],
    ["Micrófono de escritorio flexible", 18.99, null, "Micrófono de escritorio con cuello flexible y base estable. Conexión USB para videollamadas y clases virtuales."],
    ["Micrófono USB de escritorio", 24.99, null, "Micrófono USB con cuello flexible y base. Fácil de conectar, ideal para reuniones y grabaciones."],
    ["Micrófono dinámico con base de mesa", 15.99, null, "Micrófono dinámico negro con base de mesa. Práctico para karaoke, presentaciones y grabación de voz."],
    ["Micrófono condensador con brazo articulado", 59.99, 72.00, "Micrófono de estudio con iluminación RGB y soporte de brazo articulado para mesa. Ahorra espacio y mejora tu audio."]
  ],
  almacenamiento: [
    ["Memorias USB Q-CONNECT 64GB", 12.00, 16.00, "Memorias flash USB de 64GB de la marca Q-CONNECT para guardar y transportar tus archivos."],
    ["Disco duro externo Toshiba Canvio", 58.00, null, "Disco duro externo portátil Toshiba con conexión USB. Respalda tus archivos y llévalos a donde vayas."],
    ["Tarjeta microSD Kingston 128GB con adaptador", 15.50, null, "Tarjeta de memoria microSD Kingston de 128GB con adaptador SD. Para celulares, cámaras y tablets."],
    ["SSD SanDisk Ultra 3D 500GB", 54.99, null, "Unidad de estado sólido SanDisk Ultra 3D de 500GB. Arranque y carga de archivos mucho más rápidos."],
    ["Memoria USB ADATA 128GB", 14.99, null, "Memoria USB 3.2 ADATA de 128GB con tapa deslizante. Rápida y de gran capacidad."],
    ["Disco duro externo portátil negro", 55.00, null, "Disco duro externo portátil en color negro, de diseño delgado y ligero para respaldos."],
    ["SSD externo Kingston XS1000", 89.99, 105.00, "SSD externo portátil Kingston XS1000 de alta velocidad, pequeño y fácil de transportar."],
    ["Tarjeta SD Kingston 64GB", 11.99, null, "Tarjeta SD Kingston Canvas Select Plus de 64GB para cámaras fotográficas y de video."],
    ["Lector de tarjetas SD y microSD USB-C", 9.99, null, "Lector de tarjetas SD y microSD con conectores USB-C y USB-A. Compatible con laptop, tablet y celular."],
    ["Estuche protector para disco duro ORICO", 8.99, null, "Estuche rígido ORICO con cierre para proteger discos duros, cables y accesorios."]
  ],
  accesorios: [
    ["Mouse inalámbrico recargable RGB", 25.99, 31.00, "Mouse inalámbrico delgado con batería recargable e iluminación RGB. Cómodo para laptop, escritorio y oficina."],
    ["Teclado inalámbrico rosa", 39.99, null, "Teclado inalámbrico de diseño delgado en tono rosa, con conexión sin cables para tu escritorio."],
    ["Mouse inalámbrico con receptor USB", 18.50, null, "Mouse inalámbrico ergonómico en color negro. Incluye receptor USB, listo para conectar y usar."],
    ["Teclado mecánico compacto RGB", 55.00, null, "Teclado mecánico compacto con iluminación RGB y cable USB. Ideal para gaming y trabajo."],
    ["Cargador de pared con cable", 12.00, null, "Cargador de pared con cable integrado para alimentar y cargar tus dispositivos."],
    ["Hub USB de 4 puertos", 9.99, null, "Hub USB de 4 puertos para ampliar las conexiones de tu laptop o computadora. Compacto y portátil."],
    ["Soporte plegable de aluminio para laptop", 17.99, null, "Soporte de aluminio ajustable y plegable que eleva tu laptop para mejor postura y ventilación."],
    ["Power bank solar con linterna", 29.99, 36.00, "Cargador portátil con panel solar, linternas LED y varios cables integrados. Resistente para uso al aire libre."],
    ["Funda rosa para laptop con compartimentos", 15.99, null, "Funda acolchada en color rosa para laptop, con bolsillos frontales para cargador y accesorios."],
    ["Funda azul de neopreno para laptop", 12.99, null, "Funda de neopreno azul que protege tu laptop de golpes y rayones. Ligera y fácil de llevar."]
  ],
  computadoras: [
    ["Laptop HP 15 plateada", 449.00, 520.00, "Laptop HP de pantalla de 15 pulgadas, diseño delgado en color plata y Windows 11. Ideal para estudio y oficina."],
    ["Laptop HP con procesador Intel", 489.00, null, "Laptop HP con procesador Intel y acabado plateado. Equilibrio entre rendimiento y portabilidad."],
    ["Computadora de escritorio HP con monitor", 599.00, null, "Equipo de escritorio HP con monitor, teclado y mouse incluidos. Listo para usar en oficina o casa."],
    ["Computadora todo en uno HP", 699.00, null, "Computadora todo en uno HP con pantalla integrada, teclado y mouse. Ahorra espacio en tu escritorio."],
    ["Mini PC gamer compacta", 799.00, null, "Mini computadora de diseño compacto con iluminación. Potencia para juegos y trabajo en poco espacio."],
    ["Laptop gamer con Intel Core", 849.00, 929.00, "Laptop gamer con procesador Intel Core y pantalla de alto rendimiento para juegos y diseño."],
    ["Chromebook negra", 259.00, null, "Chromebook ligera y resistente, ideal para estudiantes, clases virtuales y tareas del día a día."],
    ["Monitor LED con marco delgado", 119.00, null, "Monitor LED de marcos delgados con imagen nítida. Perfecto para oficina, estudio y entretenimiento."],
    ["Monitor curvo gamer de 27 pulgadas", 189.00, 215.00, "Monitor gamer curvo de 27 pulgadas Full HD con tasa de refresco de 180Hz para juegos fluidos."],
    ["Tablet de pantalla grande", 139.00, null, "Tablet de pantalla amplia para ver videos, leer y estudiar. Ligera y fácil de llevar."]
  ],
  oficina: [
    ["Silla ergonómica de malla", 189.00, null, "Silla de oficina ergonómica con respaldo de malla transpirable y cabecero. Comodidad para largas jornadas."],
    ["Lámpara de escritorio articulada", 24.99, null, "Lámpara de escritorio negra con brazo articulado para dirigir la luz donde la necesitas."],
    ["Impresora multifuncional Epson", 349.00, null, "Impresora multifuncional Epson de inyección de tinta. Imprime, copia y escanea para oficina y negocio."],
    ["Escritorio de madera con gavetas", 159.00, 189.00, "Escritorio de madera con dos gavetas para guardar documentos. Amplio y resistente."],
    ["Calculadora científica Casio", 19.99, null, "Calculadora científica Casio con múltiples funciones para estudiantes y profesionales."],
    ["Organizador de documentos de malla", 22.50, null, "Organizador de escritorio de malla metálica con bandejas para clasificar documentos y papelería."],
    ["Archivador metálico de gavetas", 139.00, null, "Archivador metálico negro con gavetas para guardar y organizar expedientes y documentos."],
    ["Pizarra blanca rodante", 129.00, null, "Pizarra blanca con soporte de ruedas. Perfecta para reuniones, clases y presentaciones."],
    ["Trituradora de papel", 89.00, null, "Trituradora de papel para destruir documentos confidenciales de forma rápida y segura."],
    ["Caja de resmas de papel bond Reprograf", 38.00, null, "Caja de resmas de papel bond blanco Reprograf para impresión y fotocopiado de uso diario."]
  ]
};

const PRODUCTOS = [];
Object.keys(CATALOGO).forEach(cat => {
  CATALOGO[cat].forEach((d, i) => {
    PRODUCTOS.push({
      id: BASE_ID[cat] + i + 1,
      nombre: d[0],
      categoria: cat,
      precio: d[1],
      anterior: d[2] || undefined,
      descripcion: d[3] || DESC_CAT[cat],
      img: imgCat(cat, i + 1)
    });
  });
});

const ENTREGAS = { retiro: 0, panama: 3.50, interior: 6.00 };

const FORMULARIOS_BENEFICIO = {
  "Entregas disponibles": {
    desc: "Consulta cobertura y tiempo estimado para tu zona.",
    campos: `
      <div class="campo ancho">
        <label for="b-zona">Provincia o sector</label>
        <input id="b-zona" name="zona" type="text" required placeholder="Ej. Ciudad de Panamá, Arraiján, Chiriquí">
      </div>
      <div class="campo ancho">
        <label for="b-ref">Referencia de entrega</label>
        <input id="b-ref" name="referencia" type="text" placeholder="Calle, barriada o punto cercano">
      </div>`,
    msg: "Cobertura consultada. Te contactaremos con el detalle de entrega."
  },
  "Atención personalizada": {
    desc: "Déjanos tu consulta o cotización para oficinas, escuelas o compras por volumen.",
    campos: `
      <div class="campo">
        <label for="b-nombre">Tu nombre</label>
        <input id="b-nombre" name="nombre" type="text" required placeholder="Nombre completo">
      </div>
      <div class="campo">
        <label for="b-tel">Teléfono o correo</label>
        <input id="b-tel" name="contacto" type="text" required placeholder="+507 ... o correo">
      </div>
      <div class="campo ancho">
        <label for="b-msg">¿Qué necesitas cotizar?</label>
        <textarea id="b-msg" name="consulta" rows="3" required placeholder="Cuéntanos qué productos buscas..."></textarea>
      </div>`,
    msg: "Solicitud de atención enviada. ¡Gracias por escribirnos!"
  },
  "Pagos simulados": {
    desc: "Simula un método de pago de prueba para conocer el flujo académico.",
    campos: `
      <div class="campo ancho">
        <label for="b-metodo">Método de pago simulado</label>
        <select id="b-metodo" name="metodo" required>
          <option value="Tarjeta">Tarjeta (simulado)</option>
          <option value="Yappy">Yappy (simulado)</option>
          <option value="Transferencia">Transferencia (simulado)</option>
          <option value="Efectivo">Efectivo contra entrega</option>
        </select>
      </div>
      <div class="campo ancho">
        <label for="b-monto">Monto de prueba (B/.)</label>
        <input id="b-monto" name="monto" type="number" step="0.01" min="0.01" required placeholder="Ej. 25.00">
      </div>`,
    msg: "Simulación de pago registrada correctamente."
  },
  "Productos confiables": {
    desc: "Indica qué tipo de producto necesitas revisar o reportar.",
    campos: `
      <div class="campo ancho">
        <label for="b-cat">Categoría de interés</label>
        <select id="b-cat" name="categoria" required>
          <option value="Audio">Audio</option>
          <option value="Almacenamiento">Almacenamiento</option>
          <option value="Accesorios">Accesorios</option>
          <option value="Computadoras">Computadoras</option>
          <option value="Oficina">Oficina</option>
        </select>
      </div>
      <div class="campo ancho">
        <label for="b-obs">Detalle o pregunta</label>
        <input id="b-obs" name="detalle" type="text" required placeholder="Ej. Garantía, material o disponibilidad">
      </div>`,
    msg: "Información registrada sobre la categoría seleccionada."
  }
};

/* ---------- Utilidades ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const dinero = n => "B/. " + Number(n || 0).toFixed(2);
const nombreCat = id => (CATEGORIAS.find(c => c.id === id) || {}).nombre || "";
const sinTildes = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const rutaImg = src => encodeURI(src || "");

/* Si una imagen no carga, prueba variantes y al final usa el logo */
function variantesImg(src) {
  const exts = ["jpg", "png", "jpeg", "webp", "JPG", "PNG"];
  const lista = [];
  const add = s => { if (s !== src && !lista.includes(s)) lista.push(s); };
  const m = src.match(/^(.*\/)?imagen\s?(\d+)\.\w+$/i);
  if (m) {
    const dir = m[1] || "", n = +m[2];
    [...new Set([n, ((n - 1) % 10) + 1])].forEach(k => {
      [String(k).padStart(2, "0"), String(k)].forEach(num => {
        ["imagen", "imagen "].forEach(pre => exts.forEach(e => add(`${dir}${pre}${num}.${e}`)));
      });
    });
  } else {
    const base = src.replace(/\.\w+$/, "");
    exts.forEach(e => add(`${base}.${e}`));
  }
  return lista;
}

function manejarErrorImg(imgEl) {
  if (!imgEl._cola) imgEl._cola = variantesImg(decodeURI(imgEl.getAttribute("src") || ""));
  const sig = imgEl._cola.shift();
  if (sig) { imgEl.src = rutaImg(sig); return; }
  imgEl.onerror = null;
  imgEl.src = rutaImg("imagenes/logo.png");
}

function aviso(texto) {
  const a = $("#aviso");
  if (!a) return;
  a.textContent = texto;
  a.classList.add("ver", "visible");
  clearTimeout(aviso.t);
  aviso.t = setTimeout(() => a.classList.remove("ver", "visible"), 2600);
}

/* ---------- Modales ---------- */
function mostrarModal(modal) {
  if (!modal) return;
  modal.style.display = "flex";
  modal.style.position = "fixed";
  modal.style.inset = "0";
  modal.style.zIndex = "9999";
  modal.style.alignItems = "center";
  modal.style.justifyContent = "center";
  modal.style.background = "rgba(0, 0, 0, 0.55)";
  modal.style.padding = "1rem";
  modal.classList.add("abierto", "ver", "activo");
}

function ocultarModal(modal) {
  if (!modal) return;
  modal.classList.remove("abierto", "ver", "activo");
  modal.style.display = "none";
}

function asegurarModalBeneficio() {
  let modal = $("#modal-beneficio");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "modal-beneficio";
  modal.className = "modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "mb-titulo");
  modal.style.display = "none";
  modal.innerHTML = `
    <div class="modal-caja" style="max-width:480px;width:100%;position:relative;background:#fff;padding:1.5rem;border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.22);">
      <button type="button" class="cerrar-prod-x" id="mb-cerrar" aria-label="Cerrar ventana" style="position:absolute;top:10px;right:12px;background:none;border:none;font-size:1.5rem;cursor:pointer;">×</button>
      <h2 id="mb-titulo" style="margin:0 0 .35rem;"></h2>
      <p id="mb-desc" style="margin:0 0 1rem;color:#555;"></p>
      <form id="mb-form">
        <div id="mb-campos" style="display:grid;gap:.75rem;"></div>
        <div style="margin-top:1rem;display:flex;gap:.5rem;justify-content:flex-end;">
          <button type="button" class="btn" id="mb-cancelar" style="background:#e5e7eb;color:#111;">Cancelar</button>
          <button type="submit" class="btn">Enviar</button>
        </div>
      </form>
    </div>`;

  document.body.appendChild(modal);

  const cerrar = () => ocultarModal(modal);
  modal.addEventListener("click", e => { if (e.target === modal) cerrar(); });
  $("#mb-cerrar", modal).addEventListener("click", cerrar);
  $("#mb-cancelar", modal).addEventListener("click", cerrar);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.classList.contains("abierto")) cerrar();
  });

  return modal;
}

function abrirFormularioBeneficio(clave) {
  const cfg = FORMULARIOS_BENEFICIO[clave];
  if (!cfg) return;

  const modal = asegurarModalBeneficio();
  $("#mb-titulo", modal).textContent = clave;
  $("#mb-desc", modal).textContent = cfg.desc;
  $("#mb-campos", modal).innerHTML = cfg.campos;

  const form = $("#mb-form", modal);
  form.onsubmit = e => {
    e.preventDefault();
    ocultarModal(modal);
    form.reset();
    aviso(cfg.msg);
  };

  mostrarModal(modal);
}

function iniciarBeneficios() {
  const seccion = $(".beneficios");
  if (!seccion) return;

  $$(".beneficio", seccion).forEach(el => {
    el.style.cursor = "pointer";
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
    if (!el.hasAttribute("role")) el.setAttribute("role", "button");
  });

  seccion.addEventListener("click", e => {
    const tarjeta = e.target.closest(".beneficio");
    if (!tarjeta) return;
    const titulo = (tarjeta.querySelector("strong")?.textContent || "").trim();
    if (FORMULARIOS_BENEFICIO[titulo]) {
      abrirFormularioBeneficio(titulo);
    }
  });

  seccion.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const tarjeta = e.target.closest(".beneficio");
    if (!tarjeta) return;
    e.preventDefault();
    const titulo = (tarjeta.querySelector("strong")?.textContent || "").trim();
    if (FORMULARIOS_BENEFICIO[titulo]) {
      abrirFormularioBeneficio(titulo);
    }
  });
}

/* ---------- Favoritos ---------- */
function leerFavs() {
  try { return JSON.parse(localStorage.getItem(CLAVE_FAVS)) || []; }
  catch { return []; }
}
function guardarFavs(lista) {
  localStorage.setItem(CLAVE_FAVS, JSON.stringify(lista));
  sincronizarFavsUI();
}
function alternarFavorito(id) {
  const favs = leerFavs();
  const idx = favs.indexOf(id);
  if (idx >= 0) {
    favs.splice(idx, 1);
    aviso("Quitado de favoritos");
  } else {
    favs.push(id);
    aviso("Guardado en favoritos");
  }
  guardarFavs(favs);
}
function sincronizarFavsUI() {
  const favs = leerFavs();
  const badgeFav = $("#contador-fav");
  if (badgeFav) badgeFav.textContent = favs.length;
  $$("[data-fav]").forEach(btn => {
    const id = +btn.dataset.fav;
    const activo = favs.includes(id);
    btn.classList.toggle("activo", activo);
    btn.setAttribute("aria-pressed", String(activo));
    btn.textContent = activo ? "♥" : "♡";
  });
}

/* ---------- Carrito (LocalStorage) ---------- */
function leerCarrito() {
  try { return JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || []; }
  catch { return []; }
}
function guardarCarrito(c) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(c));
  actualizarContador();
}
function lanzarCarritoHaciaBoton(botonOrigen) {
  const anterior = document.querySelector(".carrito-corredor-js");
  if (anterior) anterior.remove();

  const destino = document.querySelector(".btn-carrito, [href*='carrito']");
  const rectDest = destino ? destino.getBoundingClientRect() : {
    left: window.innerWidth - 110,
    top: 56,
    width: 60,
    height: 36
  };
  const rectOrig = botonOrigen ? botonOrigen.getBoundingClientRect() : {
    left: window.innerWidth * 0.5,
    top: window.innerHeight * 0.65,
    width: 110,
    height: 38
  };

  const xIni = rectOrig.left + rectOrig.width / 2;
  const yIni = rectOrig.top + rectOrig.height / 2;
  const xFin = rectDest.left + rectDest.width / 2;
  const yFin = rectDest.top + rectDest.height / 2;

  const caja = document.createElement("div");
  caja.className = "carrito-corredor-js";
  caja.style.left = `${xIni}px`;
  caja.style.top = `${yIni}px`;

  const img = document.createElement("img");
  img.src = "imagenes/carrito.gif";
  img.alt = "Carrito corriendo de alegría";
  img.onerror = () => {
    img.remove();
    const span = document.createElement("span");
    span.className = "carrito-corredor-emoji";
    span.textContent = "🛒";
    caja.appendChild(span);
  };

  caja.appendChild(img);
  document.body.appendChild(caja);

  const duracion = 850;
  const inicioTiempo = performance.now();

  function animarPaso(ahora) {
    const t = Math.min(1, (ahora - inicioTiempo) / duracion);
    const ease = 1 - Math.pow(1 - t, 3);

    const xActual = xIni + (xFin - xIni) * ease;
    const yBase = yIni + (yFin - yIni) * ease;
    const salto = -Math.abs(Math.sin(t * Math.PI * 3)) * 22 * (1 - t * 0.4);
    const balanceo = Math.sin(t * Math.PI * 6) * 14;
    const escala = 1.25 - t * 0.45 + Math.sin(t * Math.PI) * 0.15;

    caja.style.left = `${xActual}px`;
    caja.style.top = `${yBase + salto}px`;
    caja.style.transform = `translate(-50%, -50%) scale(${escala.toFixed(2)}) rotate(${balanceo.toFixed(1)}deg)`;
    caja.style.opacity = t > 0.85 ? String(((1 - t) / 0.15).toFixed(2)) : "1";

    if (t < 1) {
      requestAnimationFrame(animarPaso);
    } else {
      caja.remove();
      if (destino) {
        destino.classList.remove("alegre");
        void destino.offsetWidth;
        destino.classList.add("alegre");
        setTimeout(() => destino.classList.remove("alegre"), 700);
      }
    }
  }

  requestAnimationFrame(animarPaso);
}
function agregarAlCarrito(id, botonOrigen = null) {
  const carrito = leerCarrito();
  const item = carrito.find(i => i.id === id);
  if (item) item.cantidad++; else carrito.push({ id, cantidad: 1 });
  guardarCarrito(carrito);
  lanzarCarritoHaciaBoton(botonOrigen);
  const p = PRODUCTOS.find(p => p.id === id);
  if (p) aviso(p.nombre + " agregado al carrito");
}
function cambiarCantidad(id, delta) {
  const carrito = leerCarrito();
  const item = carrito.find(i => i.id === id);
  if (!item) return;
  const nuevaCant = item.cantidad + delta;
  if (nuevaCant <= 0) {
    eliminarDelCarrito(id);
    return;
  }
  item.cantidad = Math.min(99, nuevaCant);
  guardarCarrito(carrito);
  pintarCarrito();
}
function eliminarDelCarrito(id) {
  guardarCarrito(leerCarrito().filter(i => i.id !== id));
  pintarCarrito();
}
function vaciarCarrito() {
  guardarCarrito([]);
  actualizarContador();
  pintarCarrito();
}
function lineasCarrito() {
  return leerCarrito().map(i => {
    const p = PRODUCTOS.find(p => p.id === i.id);
    if (!p) return null;
    return { ...p, cantidad: i.cantidad, subtotal: p.precio * i.cantidad };
  }).filter(Boolean);
}
function obtenerCostoEnvio() {
  const selectEnvio = $("#tipo-envio") || $("[name='envio']:checked");
  const claveEnvio = selectEnvio ? selectEnvio.value : "retiro";
  return ENTREGAS[claveEnvio] ?? 0;
}
function totales(envio = 0) {
  const subtotal = lineasCarrito().reduce((s, l) => s + l.subtotal, 0);
  const itbms = subtotal * ITBMS;
  return { subtotal, itbms, envio, total: subtotal + itbms + envio };
}
function actualizarContador() {
  const n = leerCarrito().reduce((s, i) => s + i.cantidad, 0);
  const c = $("#contador"); if (c) c.textContent = n;
  actualizarWhatsApp();
}
function actualizarResumenCarrito(t) {
  let subEl = $("#resumen-subtotal, #subtotal, #sub-total, #carrito-subtotal, [data-resumen='subtotal']");
  let itbEl = $("#resumen-itbms, #itbms, #impuesto, #carrito-itbms, [data-resumen='itbms']");
  let envEl = $("#resumen-envio, #envio, #carrito-envio, [data-resumen='envio']");
  let totEl = $("#resumen-total, #total, #total-pagar, #carrito-total, [data-resumen='total']");

  if (!subEl || !itbEl || !totEl) {
    $$("aside div, aside p, aside li, .resumen div, .resumen p, .resumen tr, section div, section p").forEach(fila => {
      if (fila.children.length !== 2) return;
      const etiqueta = sinTildes(fila.children[0].textContent);
      const valorEl = fila.children[1];
      if (!subEl && etiqueta.includes("subtotal")) subEl = valorEl;
      if (!itbEl && (etiqueta.includes("itbms") || etiqueta.includes("impuesto"))) itbEl = valorEl;
      if (!envEl && (etiqueta.includes("envio") || etiqueta.includes("entrega"))) envEl = valorEl;
      if (!totEl && etiqueta.startsWith("total")) totEl = valorEl;
    });
  }

  if (subEl) subEl.textContent = dinero(t.subtotal);
  if (itbEl) itbEl.textContent = dinero(t.itbms);
  if (envEl) envEl.textContent = dinero(t.envio);
  if (totEl) totEl.textContent = dinero(t.total);
}

function pintarCarrito() {
  const t = totales(obtenerCostoEnvio());
  actualizarResumenCarrito(t);

  const cuerpo = $("#carrito-cuerpo");
  if (!cuerpo) return;

  const lineas = lineasCarrito();
  const vacioEl = $("#carrito-vacio");
  const tablaWrap = $("#carrito-tabla-wrap") || cuerpo.closest("table")?.parentElement;

  if (!lineas.length) {
    cuerpo.innerHTML = "";
    if (vacioEl) vacioEl.style.display = "block";
    if (tablaWrap) tablaWrap.style.display = "none";
  } else {
    if (vacioEl) vacioEl.style.display = "none";
    if (tablaWrap) tablaWrap.style.display = "block";

    cuerpo.innerHTML = lineas.map(l => `
      <tr data-id-item="${l.id}">
        <td>
          <div style="display:flex;align-items:center;gap:.75rem;">
            <img src="${rutaImg(l.img)}" alt="${l.nombre}" style="width:52px;height:52px;object-fit:contain;border-radius:6px;" onerror="manejarErrorImg(this)">
            <div>
              <strong>${l.nombre}</strong>
              <div style="font-size:.85rem;color:#666;">${nombreCat(l.categoria)}</div>
            </div>
          </div>
        </td>
        <td>${dinero(l.precio)}</td>
        <td>
          <div style="display:inline-flex;align-items:center;gap:.4rem;">
            <button type="button" class="btn" data-restar="${l.id}" aria-label="Disminuir cantidad">−</button>
            <span>${l.cantidad}</span>
            <button type="button" class="btn" data-sumar="${l.id}" aria-label="Aumentar cantidad">+</button>
          </div>
        </td>
        <td>${dinero(l.subtotal)}</td>
        <td>
          <button type="button" class="btn" data-eliminar="${l.id}" aria-label="Eliminar ${l.nombre}">✕</button>
        </td>
      </tr>
    `).join("");
  }
}

/* ---------- Factura / Comprobante al pagar ---------- */
function obtenerCampoValor(form, selectores) {
  for (const sel of selectores) {
    const el = $(sel, form) || $(sel);
    if (el && String(el.value || "").trim()) return String(el.value).trim();
  }
  return "";
}

function construirFacturaHtml(factura) {
  const filasHtml = factura.items.map(item => `
    <tr>
      <td style="padding:.55rem .4rem;border-bottom:1px solid #e5e7eb;">
        <strong>${item.nombre}</strong><br>
        <small style="color:#6b7280;">${nombreCat(item.categoria)}</small>
      </td>
      <td style="padding:.55rem .4rem;border-bottom:1px solid #e5e7eb;text-align:center;">${item.cantidad}</td>
      <td style="padding:.55rem .4rem;border-bottom:1px solid #e5e7eb;text-align:right;">${dinero(item.precio)}</td>
      <td style="padding:.55rem .4rem;border-bottom:1px solid #e5e7eb;text-align:right;">${dinero(item.subtotal)}</td>
    </tr>
  `).join("");

  return `
    <div id="factura-comprobante" style="background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:1.5rem;margin-top:1.5rem;box-shadow:0 10px 28px rgba(0,0,0,.08);">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;border-bottom:2px solid #e87718;padding-bottom:1rem;margin-bottom:1rem;">
        <div>
          <span style="display:inline-block;background:#fff3e6;color:#c25900;font-weight:700;font-size:.8rem;padding:.25rem .6rem;border-radius:999px;margin-bottom:.35rem;">FACTURA GENERADA</span>
          <h2 style="margin:0;color:#111827;">DISTRIMAX – Logística &amp; Distribución Global</h2>
          <p style="margin:.2rem 0 0;color:#6b7280;font-size:.9rem;">Factura N.° <strong>${factura.numero}</strong> · ${factura.fecha}</p>
        </div>
        <div style="text-align:right;font-size:.9rem;color:#374151;">
          <div><strong>Cliente:</strong> ${factura.cliente.nombre || "Cliente general"}</div>
          ${factura.cliente.cedula ? `<div><strong>Cédula / RUC:</strong> ${factura.cliente.cedula}</div>` : ""}
          ${factura.cliente.correo ? `<div><strong>Correo:</strong> ${factura.cliente.correo}</div>` : ""}
          ${factura.cliente.telefono ? `<div><strong>Teléfono:</strong> ${factura.cliente.telefono}</div>` : ""}
        </div>
      </div>

      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:.92rem;">
          <thead>
            <tr style="background:#f9fafb;color:#374151;">
              <th style="padding:.55rem .4rem;text-align:left;border-bottom:1px solid #d1d5db;">Artículo</th>
              <th style="padding:.55rem .4rem;text-align:center;border-bottom:1px solid #d1d5db;">Cant.</th>
              <th style="padding:.55rem .4rem;text-align:right;border-bottom:1px solid #d1d5db;">Precio</th>
              <th style="padding:.55rem .4rem;text-align:right;border-bottom:1px solid #d1d5db;">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            ${filasHtml || `<tr><td colspan="4" style="padding:.75rem;text-align:center;color:#6b7280;">Pedido de prueba sin artículos guardados</td></tr>`}
          </tbody>
        </table>
      </div>

      <div style="margin-top:1rem;display:flex;justify-content:flex-end;">
        <div style="min-width:240px;font-size:.95rem;">
          <div style="display:flex;justify-content:space-between;padding:.25rem 0;"><span>Subtotal:</span><span>${dinero(factura.totales.subtotal)}</span></div>
          <div style="display:flex;justify-content:space-between;padding:.25rem 0;"><span>ITBMS (7 %):</span><span>${dinero(factura.totales.itbms)}</span></div>
          <div style="display:flex;justify-content:space-between;padding:.25rem 0;"><span>Entrega:</span><span>${dinero(factura.totales.envio)}</span></div>
          <div style="display:flex;justify-content:space-between;padding:.55rem 0 0;margin-top:.35rem;border-top:1px solid #d1d5db;font-size:1.1rem;font-weight:700;color:#c25900;">
            <span>Total pagado:</span><span>${dinero(factura.totales.total)}</span>
          </div>
        </div>
      </div>

      <div style="margin-top:1.25rem;display:flex;gap:.6rem;flex-wrap:wrap;justify-content:flex-end;">
        <button type="button" class="btn" id="btn-imprimir-factura">Imprimir factura</button>
        <a href="index.html" class="btn" style="text-decoration:none;background:#1f2937;color:#fff;">Ir al inicio</a>
      </div>
    </div>
  `;
}

function mostrarFacturaEnPantalla(factura) {
  let destino = $("#factura-resultado, #comprobante-compra, #factura");
  if (!destino) {
    const ancla = $("main") || document.body;
    destino = $("#factura-comprobante-wrap", ancla);
    if (!destino) {
      destino = document.createElement("section");
      destino.id = "factura-comprobante-wrap";
      ancla.appendChild(destino);
    }
  }

  destino.innerHTML = construirFacturaHtml(factura);
  destino.style.display = "block";
  destino.scrollIntoView({ behavior: "smooth", block: "start" });

  const btnImprimir = $("#btn-imprimir-factura", destino);
  if (btnImprimir) {
    btnImprimir.addEventListener("click", () => window.print());
  }
}

function procesarPagoYGenerarFactura(form) {
  let items = lineasCarrito();
  let t = totales(obtenerCostoEnvio());

  if (!items.length) {
    try {
      const ultima = JSON.parse(localStorage.getItem(CLAVE_ULTIMA_COMPRA));
      if (ultima && Array.isArray(ultima.items) && ultima.items.length) {
        items = ultima.items;
        t = ultima.totales || t;
      }
    } catch (_) {}
  }

  const factura = {
    numero: "FAC-" + String(Date.now()).slice(-6),
    fecha: new Date().toLocaleString("es-PA", { dateStyle: "medium", timeStyle: "short" }),
    cliente: {
      nombre: obtenerCampoValor(form, ["[name='nombre']", "#nombre", "#cliente-nombre", "input[type='text']"]),
      cedula: obtenerCampoValor(form, ["[name='cedula']", "[name='ruc']", "#cedula", "#ruc"]),
      correo: obtenerCampoValor(form, ["[name='correo']", "[name='email']", "#correo", "#email", "input[type='email']"]),
      telefono: obtenerCampoValor(form, ["[name='telefono']", "[name='tel']", "#telefono", "#tel", "input[type='tel']"])
    },
    items,
    totales: t
  };

  try {
    localStorage.setItem(CLAVE_ULTIMA_COMPRA, JSON.stringify(factura));
  } catch (_) {}

  vaciarCarrito();
  mostrarFacturaEnPantalla(factura);
  aviso("Pago procesado. Factura " + factura.numero + " generada.");
}

function iniciarCheckoutFactura() {
  const form = $("#form-compra, #form-checkout, #form-factura, #form-pedido") || $("form[action*='factura'], form[action*='compra'], form[action*='pago']");
  if (form && !form.dataset.facturaLista) {
    form.dataset.facturaLista = "1";
    form.addEventListener("submit", e => {
      e.preventDefault();
      procesarPagoYGenerarFactura(form);
    });
  }

  document.addEventListener("click", e => {
    const btnPagar = e.target.closest("[data-pagar], #btn-pagar, #confirmar-compra, button[type='submit']");
    if (!btnPagar) return;
    if (btnPagar.closest("#mb-form, #form-boletin, #form-buscar")) return;

    const texto = (btnPagar.textContent || "").trim();
    const esAccionPago = btnPagar.matches("[data-pagar], #btn-pagar, #confirmar-compra") ||
      /pagar|facturar|finalizar\s+compra|confirmar\s+pedido|generar\s+factura/i.test(texto);

    if (esAccionPago) {
      const formCercano = btnPagar.closest("form") || form || document;
      if (!btnPagar.closest("form")) {
        e.preventDefault();
        procesarPagoYGenerarFactura(formCercano);
      }
    }
  });
}

/* ---------- WhatsApp flotante con seguimiento al scroll ---------- */
function actualizarWhatsApp() {
  const enlace = $("#btn-whatsapp");
  const badge = $("#wa-contador");
  if (!enlace) return;

  const telefono = "5072562530";
  const lineas = lineasCarrito();
  const totalUnidades = lineas.reduce((s, l) => s + l.cantidad, 0);

  if (badge) {
    badge.textContent = totalUnidades > 0 ? totalUnidades : "0";
  }

  let mensaje = "Hola DISTRIMAX, quisiera consultar sobre sus productos.";
  if (lineas.length > 0) {
    const detalle = lineas.map(l => `- ${l.cantidad} x ${l.nombre} (${dinero(l.subtotal)})`).join("\n");
    const t = totales();
    mensaje = `Hola DISTRIMAX, quiero consultar por este pedido:\n${detalle}\nTotal estimado (con ITBMS): ${dinero(t.total)}`;
  }

  enlace.href = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
}

function iniciarScrollWhatsApp() {
  const btn = $("#btn-whatsapp");
  if (!btn) return;

  const altoBtn = 58;
  const margenSup = 85;
  const margenInf = 24;

  let actualY = margenSup;
  let destinoY = margenSup;

  const calcularY = () => {
    const altoVentana = window.innerHeight || document.documentElement.clientHeight || 700;
    const altoDoc = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight, altoVentana + 1);
    const maxScroll = Math.max(1, altoDoc - altoBtn - margenSup - margenInf);
    const scrollActual = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    const progreso = Math.min(1, Math.max(0, scrollActual / maxScroll));

    const inicioRecorrido = margenSup;
    const finRecorrido = Math.max(inicioRecorrido, altoVentana - altoBtn - margenInf);

    destinoY = inicioRecorrido + (finRecorrido - inicioRecorrido) * progreso;
  };

  calcularY();
  actualY = destinoY;
  btn.style.transform = `translate3d(0, ${actualY}px, 0)`;

  window.addEventListener("scroll", calcularY, { passive: true });
  window.addEventListener("resize", calcularY);

  const pasoAnimacion = () => {
    actualY += (destinoY - actualY) * 0.16;
    btn.style.transform = `translate3d(0, ${actualY.toFixed(1)}px, 0)`;
    requestAnimationFrame(pasoAnimacion);
  };
  requestAnimationFrame(pasoAnimacion);
}

/* ---------- Tarjetas de producto ---------- */
function tarjeta(p) {
  const desc = p.anterior ? Math.round((1 - p.precio / p.anterior) * 100) : 0;
  return `<article class="producto" data-id-prod="${p.id}">
    ${desc ? `<span class="etiqueta">-${desc}%</span>` : ""}
    <button type="button" class="btn-fav" data-fav="${p.id}" aria-label="Guardar ${p.nombre} en favoritos" aria-pressed="false">♡</button>
    <img src="${rutaImg(p.img)}" alt="${p.nombre}" loading="lazy" data-ver-producto="${p.id}" title="Ver detalles y vistas" onerror="manejarErrorImg(this)">
    <div class="cuerpo">
      <span class="cat">${nombreCat(p.categoria)}</span>
      <h3 data-ver-producto="${p.id}" title="Ver descripción completa">${p.nombre}</h3>
      ${p.descripcion ? `<p class="desc-corta">${p.descripcion}</p>` : ""}
      <div class="precio">${p.anterior ? `<del>${dinero(p.anterior)}</del>` : ""}${dinero(p.precio)} <small>+ ITBMS</small></div>
      <button type="button" class="btn" data-agregar="${p.id}">Agregar al carrito</button>
    </div></article>`;
}
function pintarRejilla(selector, lista) {
  const el = $(selector); if (!el) return;
  el.innerHTML = lista.length ? lista.map(tarjeta).join("")
    : `<p class="vacio" style="grid-column:1/-1">No encontramos productos con esa búsqueda. Prueba otra palabra.</p>`;
  sincronizarFavsUI();
}

/* ---------- Ventana flotante de detalle y carrusel de lados ---------- */
const DETALLES_POR_CATEGORIA = {
  audio: {
    texto: "Productos de audio para disfrutar de un sonido claro y una excelente experiencia multimedia.",
    specs: [
      "Calidad de sonido",
      "Diseño funcional",
      "Opciones para diferentes necesidades"
    ]
  },
  almacenamiento: {
    texto: "Soluciones para guardar, transportar y organizar información digital.",
    specs: [
      "Almacenamiento de información",
      "Compatibilidad con diferentes equipos",
      "Uso práctico y seguro"
    ]
  },
  accesorios: {
    texto: "Complementos tecnológicos que facilitan el uso y mejoran el funcionamiento de tus equipos.",
    specs: [
      "Diseños funcionales",
      "Compatibilidad tecnológica",
      "Uso práctico y eficiente"
    ]
  },
  computadoras: {
    texto: "Equipos y componentes informáticos para el trabajo, estudio y entretenimiento.",
    specs: [
      "Rendimiento y productividad",
      "Tecnología actual",
      "Soluciones informáticas"
    ]
  },
  oficina: {
    texto: "Artículos y mobiliario para mantener espacios de trabajo organizados y funcionales.",
    specs: [
      "Materiales resistentes",
      "Diseño funcional",
      "Organización de espacios"
    ]
  }
};

function obtenerVistasProducto(p) {
  if (Array.isArray(p.imagenes) && p.imagenes.length > 0) {
    return p.imagenes.map((src, idx) => ({
      src,
      lado: `Vista ${idx + 1}`,
      clase: ""
    }));
  }
  return [
    { src: p.img, lado: "Vista frontal", clase: "" },
    { src: p.img, lado: "Vista detalle", clase: "vista-detalle" },
    { src: p.img, lado: "Ángulo lateral", clase: "vista-lateral" },
    { src: p.img, lado: "Vista opuesta", clase: "vista-espejo" }
  ];
}

function asegurarModalProducto() {
  let modal = $("#modal-producto");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "modal-producto";
  modal.className = "modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "mp-titulo");
  modal.style.display = "none";
  modal.innerHTML = `
    <div class="modal-caja modal-prod-caja" style="max-width:720px;width:100%;position:relative;background:#fff;padding:1.5rem;border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.22);">
      <button type="button" class="cerrar-prod-x" id="mp-cerrar" aria-label="Cerrar ventana" style="position:absolute;top:10px;right:12px;background:none;border:none;font-size:1.5rem;cursor:pointer;">×</button>
      <div class="modal-prod-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.25rem;align-items:start;">
        <div>
          <div class="visor-carrusel" style="position:relative;border-radius:10px;overflow:hidden;background:#f5f5f5;">
            <button type="button" class="visor-flecha prev" id="mp-prev" aria-label="Vista anterior">‹</button>
            <img id="mp-img" src="" alt="" style="width:100%;max-height:280px;object-fit:contain;display:block;" onerror="manejarErrorImg(this)">
            <button type="button" class="visor-flecha next" id="mp-next" aria-label="Siguiente vista">›</button>
            <span class="visor-etiqueta-lado" id="mp-lado">Vista frontal</span>
          </div>
          <div class="visor-miniaturas" id="mp-minis" style="display:flex;gap:.5rem;margin-top:.6rem;flex-wrap:wrap;"></div>
        </div>
        <div class="modal-prod-info">
          <span class="modal-prod-cat" id="mp-cat"></span>
          <h2 id="mp-titulo" style="margin:.25rem 0 .5rem;"></h2>
          <div class="precio" id="mp-precio" style="margin-bottom:.75rem;"></div>
          <p class="modal-prod-desc" id="mp-desc" style="margin-bottom:.75rem;"></p>
          <ul class="modal-prod-specs" id="mp-specs" style="margin:0 0 1rem;padding-left:1.2rem;"></ul>
          <button type="button" class="btn btn-block" id="mp-agregar">Agregar al carrito</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(modal);

  modal.addEventListener("click", e => {
    if (e.target === modal) ocultarModal(modal);
  });
  $("#mp-cerrar", modal).addEventListener("click", () => ocultarModal(modal));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.classList.contains("abierto")) {
      ocultarModal(modal);
    }
  });

  return modal;
}

function abrirDetalleProducto(id) {
  const p = PRODUCTOS.find(item => item.id === id);
  if (!p) return;

  const modal = asegurarModalProducto();
  const vistas = obtenerVistasProducto(p);
  let indiceVista = 0;

  const imgEl = $("#mp-img", modal);
  const ladoEl = $("#mp-lado", modal);
  const minisEl = $("#mp-minis", modal);

  const renderVista = idx => {
    indiceVista = (idx + vistas.length) % vistas.length;
    const v = vistas[indiceVista];
    imgEl._cola = null;
    imgEl.onerror = () => manejarErrorImg(imgEl);
    imgEl.src = rutaImg(v.src);
    imgEl.alt = `${p.nombre} - ${v.lado}`;
    imgEl.className = v.clase || "";
    ladoEl.textContent = v.lado;
    $$(".visor-mini", minisEl).forEach((m, k) => m.classList.toggle("activa", k === indiceVista));
  };

  minisEl.innerHTML = vistas.map((v, k) => `
    <button type="button" class="visor-mini${k === 0 ? " activa" : ""}" data-vista="${k}">
      <img src="${rutaImg(v.src)}" alt="${v.lado}" class="${v.clase || ""}" onerror="manejarErrorImg(this)">
      <span>${v.lado}</span>
    </button>
  `).join("");

  minisEl.onclick = e => {
    const btn = e.target.closest(".visor-mini");
    if (btn) renderVista(+btn.dataset.vista);
  };
  $("#mp-prev", modal).onclick = () => renderVista(indiceVista - 1);
  $("#mp-next", modal).onclick = () => renderVista(indiceVista + 1);

  const infoCat = DETALLES_POR_CATEGORIA[p.categoria] || DETALLES_POR_CATEGORIA.oficina;
  $("#mp-cat", modal).textContent = nombreCat(p.categoria);
  $("#mp-titulo", modal).textContent = p.nombre;
  $("#mp-precio", modal).innerHTML = `${p.anterior ? `<del>${dinero(p.anterior)}</del>` : ""}${dinero(p.precio)} <small>+ ITBMS</small>`;
  $("#mp-desc", modal).textContent = p.descripcion || `${p.nombre}. ${infoCat.texto}`;
  $("#mp-specs", modal).innerHTML = (p.especificaciones || infoCat.specs).map(s => `<li>${s}</li>`).join("");

  const btnAgregar = $("#mp-agregar", modal);
  btnAgregar.onclick = () => {
    agregarAlCarrito(p.id, btnAgregar);
  };

  renderVista(0);
  mostrarModal(modal);
}

/* ---------- Banner de inicio y destacados ---------- */
function iniciarBannerInicio() {
  const banner = $(".banner");
  if (!banner) return;
  const diapos = $$(".diapo", banner);
  const contPuntos = $(".puntos", banner);
  if (!diapos.length) return;

  $$("img", banner).forEach(img => {
    img.addEventListener("error", () => manejarErrorImg(img));
  });

  let actual = diapos.findIndex(d => d.classList.contains("activa"));
  if (actual < 0) actual = 0;

  if (contPuntos) {
    contPuntos.innerHTML = diapos.map((_, i) =>
      `<button type="button" aria-label="Diapositiva ${i + 1}"${i === actual ? ' class="activo"' : ""}></button>`
    ).join("");
  }

  const mostrar = idx => {
    actual = (idx + diapos.length) % diapos.length;
    diapos.forEach((d, i) => d.classList.toggle("activa", i === actual));
    if (contPuntos) {
      $$("button", contPuntos).forEach((b, i) => b.classList.toggle("activo", i === actual));
    }
  };

  if (contPuntos) {
    contPuntos.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      const idx = $$("button", contPuntos).indexOf(b);
      if (idx >= 0) mostrar(idx);
    });
  }

  mostrar(actual);
  setInterval(() => mostrar(actual + 1), 4500);
}

function iniciarDestacados() {
  if (!$("#rejilla-destacados")) return;
  pintarRejilla("#rejilla-destacados", PRODUCTOS.slice(0, 8));
}

/* ---------- Carrusel de marcas ---------- */
function iniciarCarruselMarcas() {
  const pista = $("#pista-marcas");
  const contPuntos = $("#puntos-marcas");
  if (!pista || !contPuntos) return;

  const items = $$(".marca-item", pista);
  if (!items.length) return;

  const btnPrev = $(".marca-btn.prev");
  const btnNext = $(".marca-btn.next");

  const pasoAncho = () => {
    const gap = parseFloat(getComputedStyle(pista).gap) || 19;
    return (items[0].offsetWidth || 160) + gap;
  };

  contPuntos.innerHTML = items.map((_, idx) =>
    `<button type="button" aria-label="Ir a marca ${idx + 1}"${idx === 0 ? ' class="activo"' : ""}></button>`
  ).join("");

  const puntos = $$("button", contPuntos);

  const actualizarPunto = () => {
    const paso = pasoAncho();
    const indice = Math.min(puntos.length - 1, Math.max(0, Math.round(pista.scrollLeft / paso)));
    puntos.forEach((p, i) => p.classList.toggle("activo", i === indice));
  };

  const avanzar = () => {
    if (pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 8) {
      pista.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      pista.scrollBy({ left: pasoAncho(), behavior: "smooth" });
    }
  };

  const retroceder = () => {
    if (pista.scrollLeft <= 8) {
      pista.scrollTo({ left: pista.scrollWidth, behavior: "smooth" });
    } else {
      pista.scrollBy({ left: -pasoAncho(), behavior: "smooth" });
    }
  };

  if (btnNext) btnNext.addEventListener("click", avanzar);
  if (btnPrev) btnPrev.addEventListener("click", retroceder);

  puntos.forEach((punto, idx) => {
    punto.addEventListener("click", () => {
      pista.scrollTo({ left: idx * pasoAncho(), behavior: "smooth" });
    });
  });

  pista.addEventListener("scroll", actualizarPunto, { passive: true });
  setInterval(avanzar, 4000);
}

/* ---------- Carrusel de ofertas ---------- */
function iniciarOfertas() {
  const pista = $("#pista-ofertas");
  const contPuntos = $("#puntos-ofertas");
  if (!pista) return;

  const enOferta = PRODUCTOS.filter(p => p.anterior);
  if (!enOferta.length) return;

  pista.innerHTML = enOferta.map(tarjeta).join("");
  sincronizarFavsUI();

  const btnPrev = $("#ofertas-prev");
  const btnNext = $("#ofertas-next");

  const pasoAncho = () => {
    const primera = $(".producto", pista);
    const gap = parseFloat(getComputedStyle(pista).gap) || 16;
    return (primera ? primera.offsetWidth : 260) + gap;
  };

  if (contPuntos) {
    contPuntos.innerHTML = enOferta.map((_, i) =>
      `<button type="button" aria-label="Oferta ${i + 1}"${i === 0 ? ' class="activo"' : ""}></button>`
    ).join("");

    contPuntos.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      const idx = $$("button", contPuntos).indexOf(b);
      if (idx >= 0) pista.scrollTo({ left: idx * pasoAncho(), behavior: "smooth" });
    });

    pista.addEventListener("scroll", () => {
      const idx = Math.min(enOferta.length - 1, Math.max(0, Math.round(pista.scrollLeft / pasoAncho())));
      $$("button", contPuntos).forEach((b, k) => b.classList.toggle("activo", k === idx));
    }, { passive: true });
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      if (pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 8) {
        pista.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        pista.scrollBy({ left: pasoAncho(), behavior: "smooth" });
      }
    });
  }
  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      if (pista.scrollLeft <= 8) {
        pista.scrollTo({ left: pista.scrollWidth, behavior: "smooth" });
      } else {
        pista.scrollBy({ left: -pasoAncho(), behavior: "smooth" });
      }
    });
  }
}

/* ---------- Buscador solo por texto de artículos ---------- */
function obtenerDestinoProductos(q) {
  const url = new URL("productos.html", window.location.href);
  if (q) url.searchParams.set("q", q);
  return url.toString();
}

function esVistaProductos() {
  return (
    document.body.dataset.pagina === "productos" ||
    /productos\.html/i.test(window.location.pathname) ||
    Boolean($("#rejilla-productos, #catalogo, #lista-productos"))
  );
}

function resolverContenedorProductos() {
  const directo =
    $("#rejilla-productos") ||
    $("#catalogo") ||
    $("#lista-productos") ||
    $(".rejilla");

  if (directo) return directo;

  const main = $("main");
  if (!main) return null;

  let creada = $("#rejilla-productos-auto", main);
  if (!creada) {
    creada = document.createElement("div");
    creada.id = "rejilla-productos-auto";
    creada.className = "rejilla";
    creada.style.display = "grid";
    creada.style.gridTemplateColumns = "repeat(auto-fill, minmax(220px, 1fr))";
    creada.style.gap = "1rem";
    creada.style.marginTop = "1rem";
    main.appendChild(creada);
  }
  return creada;
}
function aplicarFiltrosEnCatalogo(qOverride = null) {
  if (!esVistaProductos()) return;

  const contenedor = resolverContenedorProductos();
  if (!contenedor) return;

  const params = new URLSearchParams(window.location.search);
  const catUrl = sinTildes((params.get("cat") || params.get("categoria") || "").trim());
  const qRaw = qOverride !== null ? qOverride : (params.get("q") || "");
  const qLimpia = sinTildes(qRaw.trim());

  const input = $("#buscar-texto") || $(".buscador input[type='search'], .buscador input[type='text']");
  if (input && qRaw && input.value !== qRaw) {
    input.value = qRaw;
  }

  const filtrados = PRODUCTOS.filter(prod => {
    const cumpleCat = !catUrl || catUrl === "todas" || sinTildes(prod.categoria) === catUrl;
    if (!cumpleCat) return false;
    if (!qLimpia) return true;
    const texto = sinTildes(`${prod.nombre} ${prod.descripcion || ""} ${nombreCat(prod.categoria)}`);
    return texto.includes(qLimpia);
  });

  contenedor.innerHTML = filtrados.length
    ? filtrados.map(tarjeta).join("")
    : `<p class="vacio" style="grid-column:1/-1">No se encontraron artículos${qRaw ? ` para "${qRaw}"` : ""}.</p>`;

  sincronizarFavsUI();
}

function ejecutarBusquedaDesdeControl() {
  const input = $("#buscar-texto") || $(".buscador input[type='search'], .buscador input[type='text']");
  const q = input ? input.value.trim() : "";
  const destino = obtenerDestinoProductos(q);

  if (esVistaProductos()) {
    try {
      window.history.replaceState(null, "", destino);
    } catch (_) {}
    aplicarFiltrosEnCatalogo(q);
  } else {
    window.location.href = destino;
  }
}

function iniciarBuscador() {
  const select = $("#buscar-cat");
  if (select) {
    select.style.display = "none";
  }

  const form = $("#form-buscar") || $(".buscador");
  const input = $("#buscar-texto") || (form ? $("input[type='search'], input[type='text']", form) : null);

  if (input) {
    input.disabled = false;
    input.removeAttribute("disabled");
    input.style.pointerEvents = "auto";
    if (!input.placeholder) input.placeholder = "Buscar artículos...";

    const params = new URLSearchParams(window.location.search);
    const qUrl = params.get("q");
    if (qUrl && !input.value) input.value = qUrl;

    if (!input.dataset.buscadorInputListo) {
      input.dataset.buscadorInputListo = "1";
      input.addEventListener("input", () => {
        if (esVistaProductos()) {
          aplicarFiltrosEnCatalogo(input.value);
        }
      });
      input.addEventListener("keydown", e => {
        if (e.key === "Enter") {
          e.preventDefault();
          ejecutarBusquedaDesdeControl();
        }
      });
    }
  }

  if (form && !form.dataset.buscadorListo) {
    form.dataset.buscadorListo = "1";
    form.addEventListener("submit", e => {
      e.preventDefault();
      ejecutarBusquedaDesdeControl();
    });

    const btnBuscar = $("button", form);
    if (btnBuscar) {
      btnBuscar.addEventListener("click", e => {
        if (btnBuscar.type !== "submit") {
          e.preventDefault();
          ejecutarBusquedaDesdeControl();
        }
      });
    }
  }
}

/* ---------- Delegación de clics globales ---------- */
function iniciarDelegacionGlobal() {
  document.addEventListener("click", e => {
    const btnVaciar = e.target.closest("[data-vaciar], #vaciar-carrito, .vaciar-carrito, a, button");
    if (btnVaciar && /vaciar\s+carrito/i.test(btnVaciar.textContent || "")) {
      e.preventDefault();
      vaciarCarrito();
      aviso("Carrito vaciado");
      return;
    }

    const btnFav = e.target.closest("[data-fav]");
    if (btnFav) {
      e.stopPropagation();
      alternarFavorito(+btnFav.dataset.fav);
      return;
    }

    const btnAdd = e.target.closest("[data-agregar]");
    if (btnAdd) {
      e.stopPropagation();
      agregarAlCarrito(+btnAdd.dataset.agregar, btnAdd);
      return;
    }

    const btnSumar = e.target.closest("[data-sumar]");
    if (btnSumar) {
      cambiarCantidad(+btnSumar.dataset.sumar, 1);
      return;
    }

    const btnRestar = e.target.closest("[data-restar]");
    if (btnRestar) {
      cambiarCantidad(+btnRestar.dataset.restar, -1);
      return;
    }

    const btnEliminar = e.target.closest("[data-eliminar]");
    if (btnEliminar) {
      eliminarDelCarrito(+btnEliminar.dataset.eliminar);
      return;
    }

    const verProd = e.target.closest("[data-ver-producto]");
    if (verProd) {
      abrirDetalleProducto(+verProd.dataset.verProducto);
    }
  });

  document.addEventListener("change", e => {
    if (e.target.matches("#tipo-envio, [name='envio']")) {
      pintarCarrito();
    }
  });

  const boletin = $("#form-boletin");
  if (boletin) {
    boletin.addEventListener("submit", e => {
      e.preventDefault();
      boletin.reset();
      aviso("¡Gracias por suscribirte al boletín de DISTRIMAX!");
    });
  }

  const toggleMenu = $(".menu-toggle");
  const menu = $("#menu");
  if (toggleMenu && menu) {
    toggleMenu.addEventListener("click", () => {
      const abierto = menu.classList.toggle("abierto");
      toggleMenu.setAttribute("aria-expanded", String(abierto));
    });
  }
}

/* ---------- Arranque ---------- */
document.addEventListener("DOMContentLoaded", () => {
  actualizarContador();
  sincronizarFavsUI();
  pintarCarrito();
  iniciarBuscador();
  aplicarFiltrosEnCatalogo();
  iniciarCheckoutFactura();
  iniciarBeneficios();
  iniciarBannerInicio();
  iniciarDestacados();
  iniciarCarruselMarcas();
  iniciarOfertas();
  iniciarScrollWhatsApp();
  iniciarDelegacionGlobal();
});