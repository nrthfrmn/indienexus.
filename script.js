const juegos = [
  { id: 1,  titulo: "Gorila aplastar ciudad ataque prisión escapa juego", autor: "Pixel Lobo",      genero: "Acción",       plataformas: ["Windows", "Web"],           precio: 0,     rating: 4.6, descargas: 1820, fecha: "2026-09-12",  colores: ["#7c5cff", "#00d4ff"], etiquetas: ["destrucción", "gorila", "ciudad"],descripcion: "Un gorila gigante se escapa de la prisión y arrasa la ciudad. Rompe edificios, aplasta vehículos y resiste el ataque del ejército antes de que logren detenerte." },
  { id: 2,  titulo: "Payaso esponja horror horripilante abuelita miedo", autor: "Sombra Studio",   genero: "Terror",       plataformas: ["Windows"],                  precio: 20000,  rating: 4.8, descargas: 940,  fecha: "2026-08-30", colores: ["#2b0a3d", "#7a1e48"], etiquetas: ["horror", "sigilo", "escape"],   descripcion: "Un payaso esponja siniestro y una abuelita horripilante te acechan en una casa donde nada es lo que parece. Muévete en silencio y escapa antes de que te descubran." },
  { id: 3,  titulo: "Araña Cuerda Héroe Hombre Miami Tornillo Pueblo", autor: "Luna Verde",      genero: "Acción",   plataformas: ["Windows", "Android", "Web"], precio: 10000,   rating: 4.4, descargas: 2210, fecha: "2026-09-25",colores: ["#2e7d32", "#9be15d"], etiquetas: ["superhéroe", "mundo abierto", "ciudad"],      descripcion: "Conviértete en un héroe con poderes de araña: balancéate con tu cuerda entre los edificios de Miami, enfrenta a los criminales y protege el pueblo." },
  { id: 4,  titulo: "Simulador de conducción de automóviles urbanos reales en 3D: Escuela de conducción",  autor: "Mente Hexa",      genero: "Simulación",       plataformas: ["Web", "Android"],           precio: 0,     rating: 4.2, descargas: 3100, fecha: "2026-07-18", colores: ["#00b4d8", "#90e0ef"], etiquetas: ["conducción", "realista", "3D"],     descripcion: "Aprende a manejar en una escuela de conducción con autos urbanos realistas en 3D. Practica giros, estacionamiento y tráfico hasta aprobar el examen." },
  { id: 5,  titulo: "juego bicicleta robot murciéla volador", autor: "Pixel Lobo",      genero: "Acción",     plataformas: ["Windows", "Linux"],         precio: 32000,  rating: 4.9, descargas: 1500, fecha: "2026-10-01", colores: ["#b5179e", "#f72585"], etiquetas: ["robots", "transformación", "vuelo"],        descripcion: "Una bicicleta se transforma en un robot con alas de murciélago. Vuela por la ciudad, esquiva obstáculos y derrota a los enemigos que se te crucen." },
  { id: 6,  titulo: "Esponja Área 51. Vecino Alienígena",     autor: "Cubo Rojo",       genero: "Aventura",  plataformas: ["Web", "Windows"],           precio: 0,     rating: 4.0, descargas: 2750, fecha: "2026-06-05", colores: ["#ff6b35", "#ffd23f"], etiquetas: ["sigilo", "alienígenas", "misterio"],  descripcion: "Tu vecino esconde un secreto: es un alienígena con una base en el Área 51. Infíltrate, resuelve acertijos y descubre qué oculta antes de que te atrape." },
  { id: 7,  titulo: "Horror - Monstruo Cabeza 2025", autor: "Sombra Studio",   genero: "+18",     plataformas: ["Windows", "Android"],       precio: 16000,  rating: 4.5, descargas: 870,  fecha: "2026-09-02", colores: ["#34495e", "#95a5a6"], etiquetas: ["horror", "persecución", "sigilo"],         descripcion: "Un monstruo de cabeza enorme te persigue por pasillos oscuros. Busca pistas, escóndete y encuentra la salida antes de que te alcance." },
  { id: 8,  titulo: "gato travieso casa fuga juego",  autor: "Luna Verde",      genero: "Aventura",     plataformas: ["Web"],                      precio: 0,     rating: 3.9, descargas: 4120, fecha: "2026-05-20", colores: ["#06d6a0", "#118ab2"], etiquetas: ["gatos", "escape", "casual"], descripcion: "Eres un gato travieso decidido a fugarse de casa. Salta entre muebles, haz travesuras y evita a tus dueños mientras buscas la salida." },
  { id: 9,  titulo: "Gángster Pistola Vaquero Juego",        autor: "Cubo Rojo",       genero: "Acción",       plataformas: ["Windows", "Linux"],         precio: 40000,  rating: 4.7, descargas: 1260, fecha: "2026-08-14", colores: ["#d00000", "#370617"], etiquetas: ["western", "shooter", "gángsters"],   descripcion: "Un gángster con sombrero de vaquero y pistola en mano se abre paso en el viejo oeste entre tiroteos, persecuciones y duelos al mediodía." },
  { id: 10, titulo: "Azul Monstruo Delito Luchador",    autor: "Mente Hexa",      genero: "Lucha",       plataformas: ["Web", "Android"],           precio: 8000,  rating: 4.3, descargas: 690,  fecha: "2026-09-18", colores: ["#4361ee", "#4cc9f0"], etiquetas: ["luchador", "monstruos", "crimen"],          descripcion: "Un monstruo azul se convierte en luchador contra el delito. Patrulla las calles, enfrenta a los criminales a puñetazos y protege a los vecinos." },
  { id: 11, titulo: "policía crimen ciudad juego",     autor: "Pixel Lobo",      genero: "Simulación",plataformas: ["Windows"],                  precio: 22000,   rating: 4.6, descargas: 1980, fecha: "2026-07-30", colores: ["#6c584c", "#a98467"], etiquetas: ["policía", "crimen", "ciudad"], descripcion: "Sé un oficial de policía: patrulla la ciudad, persigue delincuentes en tu patrulla y resuelve crímenes para mantener el orden en las calles." },
  { id: 12, titulo: "juego de la cárcel de gorilas enojados furiosos", autor: "Luna Verde",      genero: "Supervivencia",       plataformas: ["Web", "Windows", "Android"], precio: 0,     rating: 4.1, descargas: 2300, fecha: "2026-10-03",colores: ["#10002b", "#9d4edd"], etiquetas: ["gorilas", "cárcel", "supervivencia"], descripcion: "Estás atrapado en una cárcel llena de gorilas enojados y furiosos. Esquívalos, busca llaves y encuentra la salida antes de que te atrapen." },
  { id: 13, titulo: "Juegos de autos araña reale 3D rampa carrera",      autor: "Sombra Studio",   genero: "Carreras",          plataformas: ["Windows"],                  precio: 26000,   rating: 4.5, descargas: 760,  fecha: "2026-10-02", colores: ["#5c0a1e", "#c9184a"], etiquetas: ["autos", "rampas", "3D"],      descripcion: "Carreras en 3D con autos de temática araña. Acelera por rampas imposibles, encadena saltos y llega primero a la meta." },
  { id: 14, titulo: "Monstruo de baño: cuerda de héroe",      autor: "Cubo Rojo",       genero: "Acción",          plataformas: ["Windows", "Linux"],         precio: 0,     rating: 4.3, descargas: 1340, fecha: "2026-09-28", colores: ["#ff006e", "#3a0ca3"], etiquetas: ["monstruos", "héroe", "cuerda"],        descripcion: "Un monstruo sale del baño y solo un héroe con cuerda puede detenerlo. Balancéate, atrapa al monstruo y defiende la casa antes de que lo invada todo." },
  { id: 16, titulo: "Abuelita miedo juego horror escape",      autor: "Granny",       genero: "+18",          plataformas: ["Windows", "Linux"],         precio: 40000,     rating: 4.1, descargas: 15340, fecha: "2025-11-28", colores: ["#ff006e", "#3a0ca3"], etiquetas: ["terror", "+18", "escape"],        descripcion: "Despiertas despues de que alguien le raptara, al parecer es una abuela loca que tieneproblemas mentales y te confunde con su difunto nieto...que ella misma asesino, te enteras que no eres el primero en llegar alli, y solo tienes un objetivo, escapar, antes de que empieze la tortura..." },
];

const CLAVES = {
  sesion: "IndieNexus_sesion",
  favoritos: "IndieNexus_favoritos",
  tema: "IndieNexus_tema",
  mayor: "IndieNexus_mayor18",
  recordar18: "IndieNexus_recordar18",
  stats: "IndieNexus_stats",
  resenas: "IndieNexus_resenas"
};
const MONTOS_DONACION = [2000, 5000, 10000, 20000];
const DONACION_MIN = 1000, DONACION_MAX = 2000000;
const DISPOSITIVOS = [
  { nombre: "Computador", icono: "💻", plataformas: ["Windows", "Linux", "macOS"] },
  { nombre: "Móvil", icono: "📱", plataformas: ["Android", "iOS"] },
  { nombre: "Navegador", icono: "🌐", plataformas: ["Web"] }
];
const PLATAFORMAS = DISPOSITIVOS.flatMap((d) => d.plataformas);
const GENEROS_LOCALES = ["Acción", "Aventura", "Carreras", "Lucha", "Puzzle", "Simulación", "Supervivencia", "Terror", "Otro", "+18"];
const MADUREZ = { "+18": 0, Terror: 1, Supervivencia: 2, Acción: 3, Lucha: 4, Carreras: 5, Simulación: 6, Aventura: 7, Puzzle: 8 };
const PLATAFORMA_POR_EXT = {};
[["Windows", "exe msi bat"], ["Linux", "appimage deb rpm sh run"], ["macOS", "dmg pkg"], ["Android", "apk xapk aab"], ["iOS", "ipa"], ["Web", "html htm"]]
  .forEach(([p, exts]) => exts.split(" ").forEach((x) => { PLATAFORMA_POR_EXT[x] = p; }));
const PARES_COLOR = [["#ff2e97", "#7b2cff"], ["#18f0ff", "#2a6bff"], ["#ff9a3c", "#ff2e97"], ["#7b2cff", "#18f0ff"]];
const EXT_IMAGEN = /\.(jpe?g|png|webp|gif|avif)$/i;
const MAX_IMAGENES = 8;
const HERO_MS = 5000;
const CARGA_MS = 2600;
const ETIQUETAS_ESTRELLAS = ["Malo", "Regular", "Bien", "Muy bueno", "Excelente"];

// Correo de soporte: cambia solo esta línea por tu dirección real
const CORREO_SOPORTE = "soporte@indienexus.example";
// Abre directamente la ventana de redacción de Gmail con destinatario, asunto y texto ya escritos
const enlaceGmail = (para, asunto, cuerpo) =>
  "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(para) +
  "&su=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo);

const CONTACTOS = [
  { icono: "✉️", titulo: "Correo", dato: CORREO_SOPORTE, enlace: enlaceGmail(CORREO_SOPORTE, "Soporte IndieNexus", "Hola, equipo de IndieNexus:\n\n"), accion: "Escribir un correo" },
  { icono: "💬", titulo: "WhatsApp", dato: "+57 300 000 0000", enlace: "https://wa.me/573000000000", accion: "Abrir el chat" }
];

const LOGROS = [
  { id: "vistazo", icono: "👀", nombre: "Primer vistazo", detalle: "Abre la ficha de un juego.", meta: 1, valor: (s) => s.vistos.length },
  { id: "explorador", icono: "🧭", nombre: "Explorador", detalle: "Mira 10 juegos distintos.", meta: 10, valor: (s) => s.vistos.length },
  { id: "coleccionista", icono: "💜", nombre: "Coleccionista", detalle: "Guarda 3 juegos en favoritos.", meta: 3, valor: (s) => s.maxFav },
  { id: "descarga", icono: "⬇️", nombre: "Primera descarga", detalle: "Descarga o juega un juego gratis.", meta: 1, valor: (s) => s.descargas },
  { id: "generoso", icono: "🎁", nombre: "Corazón generoso", detalle: "Haz una donación a un estudio.", meta: 1, valor: (s) => s.donaciones },
  { id: "critico", icono: "✍️", nombre: "Crítico", detalle: "Publica una reseña.", meta: 1, valor: (s) => s.resenas },
  { id: "camaleon", icono: "🎨", nombre: "Camaleón", detalle: "Cambia entre el tema claro y el oscuro.", meta: 1, valor: (s) => s.tema }
];

function leerLocal(clave, defecto) {
  try {
    const v = localStorage.getItem(clave);
    return v ? JSON.parse(v) : defecto;
  } catch { return defecto; }
}
function guardarLocal(clave, valor) {
  try { localStorage.setItem(clave, JSON.stringify(valor)); } catch {}
}

const estado = {
  busqueda: "",
  genero: "todos",
  plataforma: "todas",
  precio: "todos",
  orden: "madurez",
  soloFavoritos: false,
  favoritos: leerLocal(CLAVES.favoritos, []),
  tema: leerLocal(CLAVES.tema, "oscuro"),
  juegoAbierto: null,
  mayor: leerLocal(CLAVES.mayor, false),
  recordar18: leerLocal(CLAVES.recordar18, false),
  menorBloqueado: false,
  edadPendiente: null,
  montoDonacion: null,
  slide: 0,
  totalSlides: 0,
  visorLista: [],
  visorPos: 0,
  plataformaDescarga: null
};
const hero = { lista: [], i: 0, timer: 0, ocupado: false };
const statsBase = () => ({ vistos: [], descargas: 0, donaciones: 0, tema: 0, maxFav: 0, resenas: 0, logros: {} });
let stats = { ...statsBase(), ...leerLocal(CLAVES.stats, {}) };
let resenas = leerLocal(CLAVES.resenas, {});
let resenaValor = 0;
let resenaEditando = null;
let DB = null;
let selJuego = [];
let selImgs = [];
const colaAvisos = [];
let mostrandoAviso = false;

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const limpiarTexto = (s) => String(s).replace(/[<>"]/g, "").trim();
const formatoPrecio = (p) => (p === 0 ? "Gratis" : "$ " + Math.round(p).toLocaleString("es-CO"));
const buscar = (id) => juegos.find((x) => x.id === id);
const aplicarColores = (el, j) => {
  el.style.setProperty("--c1", j.colores[0]);
  el.style.setProperty("--c2", j.colores[1]);
};
function fechaTexto(f) {
  const [y, m, d] = f.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("es-CO");
}
function tamano(b) {
  if (b < 1024 * 1024) return Math.max(1, Math.round(b / 1024)) + " KB";
  if (b < 1024 ** 3) return (b / 1024 / 1024).toFixed(1) + " MB";
  return (b / 1024 ** 3).toFixed(2) + " GB";
}
function hoy() {
  const d = new Date(), p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function mostrarToast(texto, ms = 1800) {
  const t = $("toast");
  t.textContent = texto;
  t.hidden = false;
  clearTimeout(mostrarToast.id);
  mostrarToast.id = setTimeout(() => (t.hidden = true), ms);
}

const MODALES = ["modal", "modalVisor", "modalDonar", "modalNacimiento", "modalSoporte", "modalLogros", "modalLocales"];
function actualizarScroll() {
  document.body.classList.toggle("sin-scroll", MODALES.some((id) => !$(id).hidden));
}
function abrir(id) {
  $(id).hidden = false;
  actualizarScroll();
}
function cerrar(id) {
  $(id).hidden = true;
  actualizarScroll();
}

function llenarSelects() {
  const base = [...new Set(juegos.map((j) => j.genero))].filter((g) => g !== "+18");
  const hay18 = juegos.some((j) => j.genero === "+18");
  const generos = ["todos", ...base, ...(hay18 ? ["+18"] : [])];
  const plataformas = ["todas", ...new Set(juegos.flatMap((j) => j.plataformas))];

  $("filtroGenero").innerHTML = generos
    .map((g) => `<option value="${g}">${g === "todos" ? "Todos los géneros" : g === "+18" ? "+18 (solo adultos)" : g}</option>`).join("");
  $("filtroPlataforma").innerHTML = plataformas
    .map((p) => `<option value="${p}">${p === "todas" ? "Todas las plataformas" : p}</option>`).join("");
}

function refrescarFiltros() {
  const g = $("filtroGenero").value, p = $("filtroPlataforma").value;
  llenarSelects();
  $("filtroGenero").value = g;
  $("filtroPlataforma").value = p;
  if ($("filtroGenero").value !== g) { $("filtroGenero").value = "todos"; estado.genero = "todos"; }
  if ($("filtroPlataforma").value !== p) { $("filtroPlataforma").value = "todas"; estado.plataforma = "todas"; }
}

function juegosFiltrados() {
  const q = estado.busqueda.toLowerCase().trim();

  const lista = juegos.filter((j) => {
    if (estado.soloFavoritos && !estado.favoritos.includes(j.id)) return false;
    if (estado.genero !== "todos" && j.genero !== estado.genero) return false;
    if (estado.plataforma !== "todas" && !j.plataformas.includes(estado.plataforma)) return false;
    if (estado.precio === "gratis" && j.precio !== 0) return false;
    if (estado.precio === "pago" && j.precio === 0) return false;
    if (q && ![j.titulo, j.autor, j.genero, ...j.etiquetas].join(" ").toLowerCase().includes(q)) return false;
    return true;
  });

  const rango = (j) => MADUREZ[j.genero] ?? 9;
  const orden = {
    madurez:    (a, b) => rango(a) - rango(b) || b.rating - a.rating,
    popular:    (a, b) => b.descargas - a.descargas,
    reciente:   (a, b) => new Date(b.fecha) - new Date(a.fecha),
    nombre:     (a, b) => a.titulo.localeCompare(b.titulo),
    precioAsc:  (a, b) => a.precio - b.precio,
    precioDesc: (a, b) => b.precio - a.precio
  };
  return lista.sort(orden[estado.orden]);
}

function portadaDe(j) {
  const li = $("juegos").querySelector(`li[data-id="${j.id}"]`);
  const img = li && li.querySelector("img[data-src]");
  return (img && img.dataset.src) || j.imagen || "";
}

function portadaHTML(j) {
  const src = portadaDe(j);
  return `<span class="inicial">${j.titulo.charAt(0)}</span>` + (src ? `<img src="${src}" alt="Portada de ${j.titulo}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : "");
}

function renderGrid() {
  const lista = juegosFiltrados();

  $("tituloLista").textContent = estado.soloFavoritos ? "Tus favoritos" : "Todos los juegos";
  $("resultados").textContent = `${lista.length} resultado${lista.length === 1 ? "" : "s"}`;
  $("vacio").hidden = lista.length > 0;

  $("grid").innerHTML = lista.map((j) => {
    const esFav = estado.favoritos.includes(j.id);
    const es18 = j.genero === "+18";
    const bloqueada = es18;
    return `
      <article class="tarjeta" data-id="${j.id}" tabindex="0" style="--c1:${j.colores[0]};--c2:${j.colores[1]}">
        <button class="fav-btn ${esFav ? "activo" : ""}" data-fav="${j.id}" aria-label="Favorito">${esFav ? "♥" : "♡"}</button>
        <div class="portada ${bloqueada ? "bloqueado" : ""}">${portadaHTML(j)}${es18 ? '<span class="sello18">+18</span>' : ""}${j.local ? '<span class="sello-local">LOCAL</span>' : ""}</div>
        <div class="tarjeta-cuerpo">
          <h3>${j.titulo}</h3>
          <p class="autor">${j.autor}</p>
          <div class="tarjeta-pie">
            <span class="precio ${j.precio === 0 ? "gratis" : ""}">${formatoPrecio(j.precio)}</span>
            ${j.local ? '<span class="rating sin-votos">Sin votos</span>' : `<span class="rating">★ ${j.rating.toFixed(1)}</span>`}
          </div>
        </div>
      </article>`;
  }).join("");

  $("contadorFav").textContent = estado.favoritos.length;
  $("btnFavoritos").classList.toggle("activo", estado.soloFavoritos);
}

function pintarHero() {
  const j = hero.lista[hero.i];
  const src = portadaDe(j);
  aplicarColores($("hero"), j);
  $("heroFondo").style.backgroundImage = src ? `url("${src}")` : "none";
  if (src) $("heroArte").src = src;
  $("heroArte").hidden = !src;
  $("heroTitulo").textContent = j.titulo;
  $("heroDescripcion").textContent = j.descripcion;
  const sig = hero.lista[(hero.i + 1) % hero.lista.length];
  if (sig && portadaDe(sig)) new Image().src = portadaDe(sig);
}

function programarHero() {
  clearTimeout(hero.timer);
  if (hero.lista.length < 2 || document.hidden) return;
  hero.timer = setTimeout(() => irAHero(hero.i + 1), HERO_MS);
}

function irAHero(n) {
  if (hero.ocupado) return;
  hero.ocupado = true;
  clearTimeout(hero.timer);
  $("hero").classList.add("cambiando");
  setTimeout(() => {
    hero.i = (n + hero.lista.length) % hero.lista.length;
    pintarHero();
    $("hero").classList.remove("cambiando");
    hero.ocupado = false;
    programarHero();
  }, 220);
}

function iniciarHero() {
  hero.lista = juegos.filter((j) => j.genero !== "+18").sort((a, b) => b.rating - a.rating).slice(0, 5);
  pintarHero();
  programarHero();
}

function galeriaDe(j) {
  const li = $("juegos").querySelector(`li[data-id="${j.id}"]`);
  const imgs = li ? [...li.querySelectorAll("img[data-src]")] : [];
  if (imgs.length) return imgs.map((img) => ({ src: img.dataset.src, alt: img.getAttribute("alt") }));
  return [{ src: j.imagen || null }, { src: null }, { src: null }];
}

function renderCarrusel(j) {
  const slides = galeriaDe(j);
  estado.galeria = slides;
  estado.slide = 0;
  estado.totalSlides = slides.length;
  aplicarColores($("carrusel"), j);
  $("carrusel").classList.toggle("bloqueado", j.genero === "+18");
  $("carruselPista").innerHTML = slides.map((s, i) => `
    <div class="slide" role="group" aria-roledescription="imagen" aria-label="Imagen ${i + 1} de ${slides.length}">
      <span class="inicial">${j.titulo.charAt(0)}</span>
      ${s.src
        ? `<img src="${s.src}" alt="${s.alt || `${j.titulo}: imagen ${i + 1}`}" draggable="false" referrerpolicy="no-referrer" onerror="this.remove()">`
        : `<span class="slide-nota">Captura ${i + 1}</span>`}
    </div>`).join("");

  $("carruselPuntos").innerHTML = slides
    .map((_, i) => `<button type="button" class="punto" data-slide="${i}" aria-label="Ir a la imagen ${i + 1}"></button>`).join("");
  $("carrusel").classList.toggle("una-sola", slides.length < 2);
  irASlide(0);
}

function irASlide(n) {
  const total = estado.totalSlides;
  if (!total) return;
  estado.slide = (n + total) % total;
  $("carruselPista").style.setProperty("--slide", estado.slide);
  $("carruselContador").textContent = `${estado.slide + 1} / ${total}`;
  document.querySelectorAll("#carruselPuntos .punto").forEach((p, i) => {
    p.classList.toggle("activo", i === estado.slide);
    p.setAttribute("aria-current", i === estado.slide ? "true" : "false");
  });
}

/* Visor: al hacer clic en una imagen del carrusel se ve completa */
function pintarVisor() {
  const it = estado.visorLista[estado.visorPos];
  if (!it) return;
  const j = buscar(estado.juegoAbierto);
  $("visorImg").src = it.src;
  $("visorImg").alt = it.alt || (j ? `${j.titulo}: imagen ${it.i + 1}` : "Imagen ampliada");
  $("visorContador").textContent = `${estado.visorPos + 1} / ${estado.visorLista.length}`;
  document.querySelector("#modalVisor .visor").classList.toggle("una-sola", estado.visorLista.length < 2);
}

function abrirVisor(indiceSlide) {
  estado.visorLista = (estado.galeria || []).map((s, i) => ({ ...s, i })).filter((s) => s.src);
  const pos = estado.visorLista.findIndex((s) => s.i === indiceSlide);
  if (pos < 0) return;
  estado.visorPos = pos;
  pintarVisor();
  abrir("modalVisor");
}

function irAVisor(n) {
  const total = estado.visorLista.length;
  if (!total) return;
  estado.visorPos = (n + total) % total;
  pintarVisor();
  irASlide(estado.visorLista[estado.visorPos].i);
}

function datosHTML(j) {
  const filas = j.local
    ? [
        ["Género", j.genero],
        ["Plataformas", j.plataformas.join(", ")],
        ["Archivos", `${j.archivos.length} (${tamano(j.archivos.reduce((s, a) => s + a.blob.size, 0))})`],
        ["Agregado", fechaTexto(j.fecha)],
        ["Origen", "Tu computador"]
      ]
    : [
        ["Género", j.genero],
        ["Plataformas", j.plataformas.join(", ")],
        ["Valoración", `★ ${j.rating.toFixed(1)}`],
        ["Descargas", j.descargas.toLocaleString("es-CO")],
        ["Lanzamiento", fechaTexto(j.fecha)],
        ["Precio", formatoPrecio(j.precio)]
      ];
  return filas.map(([k, v]) => `<li><span>${k}:</span> ${esc(v)}</li>`).join("");
}

function descargasHTML(j) {
  const conocidas = DISPOSITIVOS.flatMap((d) => d.plataformas);
  const grupos = DISPOSITIVOS.map((d) => ({ ...d, items: j.plataformas.filter((p) => d.plataformas.includes(p)) }));
  const otras = j.plataformas.filter((p) => !conocidas.includes(p));
  if (otras.length) grupos.push({ nombre: "Otros", icono: "📦", items: otras });

  const grupo = (g) => `
    <div class="disp-grupo">
      <h4><span aria-hidden="true">${g.icono}</span> ${g.nombre}</h4>
      ${g.items.map((p) => {
        const etiqueta = j.precio > 0 ? `🛒 Comprar ${formatoPrecio(j.precio)}` : p === "Web" ? "▶ Jugar" : "⬇ Descargar";
        const a = j.local && j.archivos.find((x) => x.plataforma === p);
        const nombre = a ? `${esc(p)} <small class="arch-info">${esc(a.nombre)} · ${tamano(a.blob.size)}</small>` : p;
        return `<div class="disp-fila">
          <span class="disp-nombre">${nombre}</span>
          <button type="button" class="btn-primary btn-chico" data-plataforma="${p}">${etiqueta}</button>
        </div>`;
      }).join("")}
    </div>`;

  return grupos.filter((g) => g.items.length).map(grupo).join("")
    + (j.local ? '<p class="nota">Estos archivos están guardados solo en este navegador.</p>' : "");
}

function iniciarDescarga(j, plataforma) {
  const url = j.enlaces && j.enlaces[plataforma];
  if (url) { window.open(url, "_blank", "noopener"); return; }
  // Sin enlace real: la descarga es una simulación (proyecto académico)
  setTimeout(() => mostrarToast("Demostración: este juego aún no tiene un archivo real para descargar.", 3500), 1900);
}

function descargarLocal(j, plataforma) {
  const a = j.archivos.find((x) => x.plataforma === plataforma);
  if (!a) return;
  const url = URL.createObjectURL(a.blob);
  if (plataforma === "Web") {
    window.open(url, "_blank");
    mostrarToast("Abriendo el juego en el navegador ▶");
    return;
  }
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = a.nombre;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  mostrarToast(`Descargando ${a.nombre} ⬇`, 2800);
}

function abrirModal(id) {
  const j = buscar(id);
  if (!j) return;
  estado.juegoAbierto = id;

  renderCarrusel(j);
  $("modalTitulo").textContent = j.titulo;
  $("modalAutor").textContent = "por " + j.autor;
  $("modalDescripcion").textContent = j.descripcion;
  $("modalEtiquetas").innerHTML = j.etiquetas.map((e) => `<span class="etiqueta" data-etiqueta="${e}">#${e}</span>`).join("");
  $("modalDatos").innerHTML = datosHTML(j);
  $("modalDescargas").innerHTML = descargasHTML(j);
  actualizarBotonFavModal();
  $("resenasOrden").value = "recientes";
  limpiarFormResena();
  renderResenas();

  abrir("modal");
  if (!stats.vistos.includes(id)) {
    stats.vistos.push(id);
    revisarLogros();
  }
}

function abrirJuego(id) {
  const j = buscar(id);
  if (!j) return;
  if (j.genero === "+18") pedirEdad(() => abrirModal(id), null, true);
  else abrirModal(id);
}

function cerrarModal() {
  cerrar("modal");
  estado.juegoAbierto = null;
}

const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

function llenarFechaNacimiento() {
  const anio = new Date().getFullYear();
  $("nacDia").innerHTML = '<option value="">Día</option>' +
    Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join("");
  $("nacMes").innerHTML = '<option value="">Mes</option>' +
    MESES.map((m, i) => `<option value="${i + 1}">${m}</option>`).join("");
  $("nacAnio").innerHTML = '<option value="">Año</option>' +
    Array.from({ length: 111 }, (_, i) => `<option value="${anio - i}">${anio - i}</option>`).join("");
}

function pedirEdad(alConfirmar, alCancelar, siempre) {
  if (estado.menorBloqueado) {
    mostrarToast("No puedes acceder a este contenido", 2600);
    if (alCancelar) alCancelar();
    return;
  }
  if (estado.recordar18 || (estado.mayor && !siempre)) { alConfirmar(); return; }
  estado.edadPendiente = { ok: alConfirmar, no: alCancelar };
  ["nacDia", "nacMes", "nacAnio"].forEach((id) => ($(id).value = ""));
  $("nacRecordar").checked = false;
  $("nacError").hidden = true;
  abrir("modalNacimiento");
  $("nacDia").focus();
}

function cancelarNacimiento() {
  cerrar("modalNacimiento");
  const p = estado.edadPendiente;
  estado.edadPendiente = null;
  if (p && p.no) p.no();
}

/* Paso 2: validar la fecha y calcular la edad */
function confirmarNacimiento() {
  const d = Number($("nacDia").value), m = Number($("nacMes").value), a = Number($("nacAnio").value);
  const error = (t) => { $("nacError").textContent = t; $("nacError").hidden = false; };
  if (!d || !m || !a) return error("Completa día, mes y año.");
  const nac = new Date(a, m - 1, d);
  if (nac.getFullYear() !== a || nac.getMonth() !== m - 1 || nac.getDate() !== d) return error("Esa fecha no existe. Revísala.");
  const hoy = new Date();
  if (nac > hoy) return error("La fecha no puede ser futura.");
  let edad = hoy.getFullYear() - a;
  if (hoy.getMonth() < m - 1 || (hoy.getMonth() === m - 1 && hoy.getDate() < d)) edad--;

  if (edad < 18) {
    estado.menorBloqueado = true;
    cerrar("modalNacimiento");
    const p = estado.edadPendiente;
    estado.edadPendiente = null;
    mostrarToast("Lo sentimos, este contenido es solo para mayores de 18 años", 3200);
    if (p && p.no) p.no();
    return;
  }

  estado.mayor = true;
  guardarLocal(CLAVES.mayor, true);
  if ($("nacRecordar").checked) {
    estado.recordar18 = true;
    guardarLocal(CLAVES.recordar18, true);
  }
  cerrar("modalNacimiento");
  const p = estado.edadPendiente;
  estado.edadPendiente = null;
  renderGrid();
  if (p && p.ok) p.ok();
}

function marcarMonto(m) {
  estado.montoDonacion = m;
  document.querySelectorAll("#montos .monto").forEach((b) =>
    b.classList.toggle("activo", Number(b.dataset.monto) === m));
}

function abrirDonacion(j, plataforma) {
  estado.plataformaDescarga = plataforma || null;
  aplicarColores($("modalDonar"), j);
  $("donarTitulo").textContent = plataforma ? `Descargando ${j.titulo} para ${plataforma}` : `Descargando ${j.titulo}`;
  $("donarTexto").textContent = `${j.autor} lo comparte gratis. Si te gustó, puedes dejarle una donación. Es opcional.`;
  $("montos").innerHTML = MONTOS_DONACION
    .map((m) => `<button type="button" class="monto" data-monto="${m}">${formatoPrecio(m)}</button>`).join("");
  $("montoOtro").value = "";
  $("donarError").hidden = true;
  marcarMonto(5000);
  abrir("modalDonar");
  $("donarConfirmar").focus();
}

function cerrarDonacion() { cerrar("modalDonar"); }

function confirmarDonacion() {
  const m = estado.montoDonacion;
  if (!Number.isFinite(m) || m < DONACION_MIN || m > DONACION_MAX) {
    $("donarError").textContent = `Elige un monto o escribe uno entre ${formatoPrecio(DONACION_MIN)} y ${formatoPrecio(DONACION_MAX)}.`;
    $("donarError").hidden = false;
    return;
  }
  const j = buscar(estado.juegoAbierto);
  cerrarDonacion();
  iniciarDescarga(j, estado.plataformaDescarga);
  mostrarToast(`¡Gracias por donar ${formatoPrecio(m)} a ${j.autor}! Descargando ⬇`, 2800);
  sumar("descargas", "donaciones");
}

function actualizarBotonFavModal() {
  const esFav = estado.favoritos.includes(estado.juegoAbierto);
  $("modalFav").textContent = esFav ? "♥ En favoritos" : "♡ Favorito";
  $("modalFav").classList.toggle("activo", esFav);
}

function alternarFavorito(id) {
  const i = estado.favoritos.indexOf(id);
  if (i >= 0) {
    estado.favoritos.splice(i, 1);
    mostrarToast("Quitado de favoritos");
  } else {
    estado.favoritos.push(id);
    mostrarToast("Agregado a favoritos ♥");
  }
  guardarLocal(CLAVES.favoritos, estado.favoritos);
  renderGrid();
  actualizarBotonFavModal();
  stats.maxFav = Math.max(stats.maxFav, estado.favoritos.length);
  revisarLogros();
}

function aplicarTema() {
  document.body.classList.toggle("claro", estado.tema === "claro");
  $("btnTema").textContent = estado.tema === "claro" ? "☀️" : "🌙";
  guardarLocal(CLAVES.tema, estado.tema);
}

const estrellas = (n) => "★".repeat(n) + "☆".repeat(5 - n);

function renderResenas() {
  $("resenaAviso").hidden = !esInvitado();
  const lista = resenas[estado.juegoAbierto] || [];
  $("resenasOrden").hidden = lista.length < 2;
  if (!lista.length) {
    $("resenasResumen").innerHTML = '<p class="resenas-vacio">Aún no hay reseñas. ¡Escribe la primera!</p>';
    $("resenasLista").innerHTML = "";
    return;
  }

  const prom = lista.reduce((s, r) => s + r.valor, 0) / lista.length;
  const filas = [5, 4, 3, 2, 1].map((n) => {
    const c = lista.filter((r) => r.valor === n).length;
    return `<li><span>${n}★</span><span class="res-barra"><span style="width:${(c / lista.length) * 100}%"></span></span><span>${c}</span></li>`;
  }).join("");
  $("resenasResumen").innerHTML = `
    <div class="res-prom">
      <strong>${prom.toFixed(1)}</strong>
      <span class="res-estrellas" aria-hidden="true">${estrellas(Math.round(prom))}</span>
      <small>${lista.length} reseña${lista.length === 1 ? "" : "s"}</small>
    </div>
    <ul class="res-dist">${filas}</ul>`;

  const orden = {
    recientes: (a, b) => b.fecha - a.fecha,
    mejores: (a, b) => b.valor - a.valor || b.fecha - a.fecha,
    peores: (a, b) => a.valor - b.valor || b.fecha - a.fecha
  }[$("resenasOrden").value];

  $("resenasLista").innerHTML = [...lista].sort(orden).map((r) => `
    <li class="resena">
      <div class="resena-cab">
        <span class="resena-autor">${esc(r.nombre)}</span>
        <span class="res-estrellas" role="img" aria-label="${r.valor} de 5 estrellas">${estrellas(r.valor)}</span>
        <span class="resena-fecha">${new Date(r.fecha).toLocaleDateString("es-CO")}</span>
      </div>
      <p class="resena-texto">${esc(r.texto)}</p>
      <div class="resena-acc">
        <button type="button" class="link-btn" data-editar="${r.id}">Editar</button>
        <button type="button" class="link-btn peligro" data-borrar="${r.id}">Eliminar</button>
      </div>
    </li>`).join("");
}

function marcarEstrellas(n) {
  resenaValor = n;
  document.querySelectorAll("#estrellasForm .estrella-btn").forEach((b) => {
    const v = Number(b.dataset.valor);
    b.classList.toggle("on", v <= n);
    b.setAttribute("aria-checked", v === n ? "true" : "false");
  });
  $("estrellasEtiqueta").textContent = n ? ETIQUETAS_ESTRELLAS[n - 1] : "";
}

function limpiarFormResena() {
  resenaEditando = null;
  $("formResena").reset();
  marcarEstrellas(0);
  $("resenaContador").textContent = "0 / 500";
  $("resenaError").hidden = true;
  $("resenaEnviar").textContent = "Publicar reseña";
  $("resenaCancelar").hidden = true;
}

/* Reseñas: solo para cuentas creadas. Los invitados van a la pantalla de acceso. */
function esInvitado() {
  const s = leerLocal(CLAVES.sesion, null);
  return !s || s.tipo !== "usuario";
}
function pedirCuenta() {
  try { sessionStorage.setItem("IndieNexus_volver", location.pathname.split("/").pop() || "juegos.html"); } catch {}
  try { localStorage.removeItem(CLAVES.sesion); } catch {}
  location.href = "login.html";
}
function guardiaResena(e) {
  if (!esInvitado()) return;
  e.preventDefault();
  pedirCuenta();
}

function enviarResena(e) {
  e.preventDefault();
  if (esInvitado()) return pedirCuenta();
  const texto = $("resenaTexto").value.trim();
  const nombre = $("resenaNombre").value.trim().slice(0, 24) || "Anónimo";
  const error = !resenaValor ? "Elige una puntuación de 1 a 5 estrellas."
    : texto.length < 10 ? "Cuéntanos un poco más: escribe al menos 10 caracteres." : "";
  $("resenaError").textContent = error;
  $("resenaError").hidden = !error;
  if (error) return;

  const lista = resenas[estado.juegoAbierto] || (resenas[estado.juegoAbierto] = []);
  const existente = resenaEditando && lista.find((r) => r.id === resenaEditando);
  if (existente) {
    Object.assign(existente, { nombre, valor: resenaValor, texto });
    mostrarToast("Reseña actualizada ✓");
  } else {
    lista.push({ id: Date.now(), nombre, valor: resenaValor, texto, fecha: Date.now() });
    mostrarToast("Reseña publicada ✓");
    stats.resenas += 1;
  }
  guardarLocal(CLAVES.resenas, resenas);
  limpiarFormResena();
  renderResenas();
  revisarLogros();
}

function accionResena(e) {
  const ed = e.target.closest("[data-editar]");
  const br = e.target.closest("[data-borrar]");
  const lista = resenas[estado.juegoAbierto] || [];
  if (ed) {
    const r = lista.find((x) => x.id === Number(ed.dataset.editar));
    if (!r) return;
    resenaEditando = r.id;
    $("resenaNombre").value = r.nombre === "Anónimo" ? "" : r.nombre;
    $("resenaTexto").value = r.texto;
    $("resenaContador").textContent = `${r.texto.length} / 500`;
    marcarEstrellas(r.valor);
    $("resenaEnviar").textContent = "Guardar cambios";
    $("resenaCancelar").hidden = false;
    $("formResena").scrollIntoView({ behavior: "smooth", block: "center" });
    $("resenaTexto").focus();
  } else if (br && confirm("¿Eliminar esta reseña?")) {
    const id = Number(br.dataset.borrar);
    resenas[estado.juegoAbierto] = lista.filter((x) => x.id !== id);
    guardarLocal(CLAVES.resenas, resenas);
    if (resenaEditando === id) limpiarFormResena();
    renderResenas();
  }
}

function guardarStats() { guardarLocal(CLAVES.stats, stats); }

function sumar(...campos) {
  campos.forEach((c) => { stats[c] += 1; });
  revisarLogros();
}

function revisarLogros() {
  LOGROS.forEach((l) => {
    if (stats.logros[l.id] || l.valor(stats) < l.meta) return;
    stats.logros[l.id] = new Date().toISOString();
    colaAvisos.push(l);
  });
  guardarStats();
  $("contadorLogros").textContent = Object.keys(stats.logros).length;
  if (!mostrandoAviso) siguienteAviso();
  if (!$("modalLogros").hidden) pintarLogros();
}

function siguienteAviso() {
  const aviso = $("toastLogro");
  const logro = colaAvisos.shift();
  mostrandoAviso = Boolean(logro);
  aviso.hidden = !logro;
  if (!logro) return;
  aviso.innerHTML = `
    <span class="tl-icono" aria-hidden="true">${logro.icono}</span>
    <span class="tl-texto"><small>¡Logro desbloqueado!</small><strong>${logro.nombre}</strong></span>`;
  setTimeout(siguienteAviso, 3500);
}

function pintarLogros() {
  const hechos = LOGROS.filter((l) => stats.logros[l.id]).length;
  $("logrosResumen").textContent = `${hechos} de ${LOGROS.length} logros desbloqueados`;
  $("logrosBarra").style.setProperty("--pct", `${Math.round((hechos / LOGROS.length) * 100)}%`);

  $("logrosLista").innerHTML = LOGROS.map((l) => {
    const ok = Boolean(stats.logros[l.id]);
    const actual = ok ? l.meta : Math.min(l.meta, l.valor(stats));
    const nota = ok ? `Desbloqueado el ${new Date(stats.logros[l.id]).toLocaleDateString("es-CO")}` : `${actual} / ${l.meta}`;
    return `
      <li class="logro ${ok ? "ok" : ""}">
        <span class="logro-icono" aria-hidden="true">${l.icono}</span>
        <div class="logro-info">
          <h3>${l.nombre}</h3>
          <p>${l.detalle}</p>
          <div class="logro-barra"><span style="width:${Math.round((actual / l.meta) * 100)}%"></span></div>
          <small>${nota}</small>
        </div>
      </li>`;
  }).join("");
}

function pintarSoporte() {
  $("contactoLista").innerHTML = CONTACTOS.map((c) => `
    <li class="contacto">
      <span class="contacto-icono" aria-hidden="true">${c.icono}</span>
      <div class="contacto-info"><small>${c.titulo}</small><strong>${c.dato}</strong></div>
      <div class="contacto-acc">
        <a class="btn-primary btn-chico" href="${c.enlace}" target="_blank" rel="noopener">${c.accion}</a>
      </div>
    </li>`).join("");
}

function abrirDB() {
  return new Promise((res) => {
    if (!window.indexedDB) return res(null);
    const r = indexedDB.open("IndieNexusJuegos", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("juegos", { keyPath: "id" });
    r.onsuccess = () => res(r.result);
    r.onerror = () => res(null);
  });
}

function dbPedir(modo, fn) {
  return new Promise((res, rej) => {
    if (!DB) return rej(new Error("sin db"));
    const tx = DB.transaction("juegos", modo);
    const pedido = fn(tx.objectStore("juegos"));
    tx.oncomplete = () => res(pedido && pedido.result);
    tx.onerror = tx.onabort = () => rej(tx.error);
  });
}

function construirJuego(r) {
  const urls = r.imagenes.map((b) => URL.createObjectURL(b));
  const j = {
    id: r.id, titulo: r.titulo, autor: r.autor, genero: r.genero,
    plataformas: r.archivos.map((a) => a.plataforma),
    precio: 0, rating: 0, descargas: 0, fecha: r.fecha, colores: r.colores,
    etiquetas: ["local"],
    descripcion: r.descripcion || "Juego agregado desde tu computador.",
    local: true, archivos: r.archivos, imagen: urls[0] || "", urls
  };
  const li = document.createElement("li");
  li.dataset.id = j.id;
  li.innerHTML = urls.map((u, i) => `<img data-src="${u}" alt="${esc(j.titulo)}: ${i === 0 ? "portada" : "imagen " + (i + 1)}">`).join("");
  $("juegos").appendChild(li);
  juegos.push(j);
  return j;
}

function errorLocal(t) {
  $("locError").textContent = t;
  $("locError").hidden = !t;
}

function abrirLocales() {
  errorLocal("");
  abrir("modalLocales");
  $("locTitulo").focus();
}

function pintarLista() {
  const juego = selJuego.map((s, i) => `
    <li>
      <span>🎮 ${esc(s.file.name)} <small>${tamano(s.file.size)}</small></span>
      <select data-p="${i}" aria-label="Plataforma de ${esc(s.file.name)}">
        ${PLATAFORMAS.map((p) => `<option${p === s.plataforma ? " selected" : ""}>${p}</option>`).join("")}
      </select>
      <button type="button" data-q="j${i}" aria-label="Quitar">✕</button>
    </li>`).join("");
  const imgs = selImgs.map((s, i) => `
    <li>
      <img src="${s.url}" alt="">
      <span>${esc(s.file.name)}${i === 0 ? " <small>(portada)</small>" : ""}</span>
      <button type="button" data-q="i${i}" aria-label="Quitar">✕</button>
    </li>`).join("");
  $("locLista").innerHTML = juego + imgs;
}

function limpiarSeleccion() {
  selImgs.forEach((s) => URL.revokeObjectURL(s.url));
  selJuego = [];
  selImgs = [];
  pintarLista();
}

function recibirArchivos(files) {
  const sinExt = (n) => n.replace(/\.[^.]+$/, "").replace(/_/g, " ").trim();
  let ignorados = 0;
  Array.from(files).forEach((f) => {
    if (/^image\//.test(f.type) || EXT_IMAGEN.test(f.name)) {
      if (selImgs.length >= MAX_IMAGENES) { ignorados++; return; }
      selImgs.push({ file: f, url: URL.createObjectURL(f) });
    } else {
      const ext = ((f.name.match(/\.([^.]+)$/) || [])[1] || "").toLowerCase();
      selJuego.push({ file: f, plataforma: PLATAFORMA_POR_EXT[ext] || "Windows" });
    }
  });
  if (selJuego.length && !$("locTitulo").value.trim()) $("locTitulo").value = sinExt(selJuego[0].file.name);
  pintarLista();
  errorLocal(ignorados ? `Máximo ${MAX_IMAGENES} imágenes: se ignoraron ${ignorados}.` : "");
}

function mostrarNuevo(j) {
  refrescarFiltros();
  if (juegosFiltrados().some((x) => x.id === j.id)) renderGrid();
  else $("limpiar").click();
  const t = document.querySelector(`#grid .tarjeta[data-id="${j.id}"]`);
  if (!t) return;
  t.classList.add("nueva");
  t.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => t.classList.remove("nueva"), 2600);
}

function agregarJuegoLocal(e) {
  e.preventDefault();
  if (!selJuego.length) return errorLocal("Arrastra al menos el archivo del juego (.exe, .apk, .zip, .html…).");
  const usadas = selJuego.map((s) => s.plataforma);
  const repetida = usadas.find((p, i) => usadas.indexOf(p) !== i);
  if (repetida) return errorLocal(`Hay dos archivos para ${repetida}. Cambia la plataforma de uno de ellos.`);

  const rec = {
    id: Date.now(),
    titulo: limpiarTexto($("locTitulo").value) || selJuego[0].file.name.replace(/\.[^.]+$/, ""),
    autor: limpiarTexto($("locAutor").value) || "Autor desconocido",
    genero: $("locGenero").value,
    descripcion: limpiarTexto($("locDescripcion").value),
    fecha: hoy(),
    colores: PARES_COLOR[juegos.filter((x) => x.local).length % PARES_COLOR.length],
    archivos: selJuego.map((s) => ({ nombre: s.file.name, plataforma: s.plataforma, blob: s.file })),
    imagenes: selImgs.map((s) => s.file)
  };

  let fallo = false;
  const guardado = DB ? dbPedir("readwrite", (st) => st.put(rec)) : Promise.reject(new Error("sin db"));
  guardado.catch(() => { fallo = true; }).then(() => {
    const j = construirJuego(rec);
    $("formLocales").reset();
    limpiarSeleccion();
    cerrar("modalLocales");
    mostrarNuevo(j);
    if (fallo) mostrarToast("No se pudo guardar en el navegador: el juego estará hasta que cierres la página.", 4500);
    else mostrarToast("Juego agregado ✓");
  });
}

function borrarJuegosLocales() {
  const propios = juegos.filter((x) => x.local);
  if (!propios.length) return errorLocal("Todavía no has agregado juegos.");
  if (!confirm("¿Borrar todos los juegos que agregaste?")) return;

  const ids = new Set(propios.map((x) => x.id));
  propios.forEach((j) => {
    j.urls.forEach((u) => URL.revokeObjectURL(u));
    const li = $("juegos").querySelector(`li[data-id="${j.id}"]`);
    if (li) li.remove();
    delete resenas[j.id];
  });
  for (let i = juegos.length - 1; i >= 0; i--) if (juegos[i].local) juegos.splice(i, 1);
  if (DB) dbPedir("readwrite", (st) => st.clear()).catch(() => {});

  estado.favoritos = estado.favoritos.filter((id) => !ids.has(id));
  guardarLocal(CLAVES.favoritos, estado.favoritos);
  guardarLocal(CLAVES.resenas, resenas);

  cerrar("modalLocales");
  refrescarFiltros();
  renderGrid();
  mostrarToast("Juegos locales borrados");
}

function iniciarLocales() {
  $("locGenero").innerHTML = GENEROS_LOCALES
    .map((g) => `<option value="${g}">${g === "+18" ? "+18 (solo adultos)" : g}</option>`).join("");

  $("abrirLocales").addEventListener("click", abrirLocales);
  $("formLocales").addEventListener("submit", agregarJuegoLocal);
  $("locBorrar").addEventListener("click", borrarJuegosLocales);
  $("locSoltar").addEventListener("click", () => $("locArchivos").click());
  $("locSoltar").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); $("locArchivos").click(); }
  });
  $("locArchivos").addEventListener("change", function () { recibirArchivos(this.files); this.value = ""; });

  $("locLista").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-q]");
    if (!b) return;
    const n = Number(b.dataset.q.slice(1));
    if (b.dataset.q[0] === "i") URL.revokeObjectURL(selImgs.splice(n, 1)[0].url);
    else selJuego.splice(n, 1);
    pintarLista();
  });
  $("locLista").addEventListener("change", (e) => {
    const s = e.target.closest("select[data-p]");
    if (s) selJuego[Number(s.dataset.p)].plataforma = s.value;
  });

  let contDrag = 0;
  const conArchivos = (e) => !!e.dataTransfer && Array.from(e.dataTransfer.types || []).includes("Files");
  const otroModal = () => MODALES.some((id) => id !== "modalLocales" && !$(id).hidden);
  window.addEventListener("dragenter", (e) => {
    if (!conArchivos(e)) return;
    e.preventDefault();
    if (otroModal()) return;
    contDrag++;
    document.body.classList.add("arrastrando");
  });
  window.addEventListener("dragover", (e) => { if (conArchivos(e)) e.preventDefault(); });
  window.addEventListener("dragleave", (e) => {
    if (!conArchivos(e)) return;
    contDrag = Math.max(0, contDrag - 1);
    if (!contDrag) document.body.classList.remove("arrastrando");
  });
  window.addEventListener("drop", (e) => {
    if (!conArchivos(e)) return;
    e.preventDefault();
    contDrag = 0;
    document.body.classList.remove("arrastrando");
    if (otroModal()) return;
    abrirLocales();
    recibirArchivos(e.dataTransfer.files);
  });

  abrirDB()
    .then((db) => { DB = db; return db ? dbPedir("readonly", (st) => st.getAll()) : []; })
    .then((regs) => {
      if (!regs || !regs.length) return;
      regs.sort((a, b) => a.id - b.id).forEach(construirJuego);
      refrescarFiltros();
      renderGrid();
    })
    .catch(() => {});
}

function iniciarEventos() {
  const CIERRES = {
    modalVisor: () => cerrar("modalVisor"),
    modalNacimiento: cancelarNacimiento,
    modalDonar: cerrarDonacion,
    modalLocales: () => cerrar("modalLocales"),
    modalSoporte: () => cerrar("modalSoporte"),
    modalLogros: () => cerrar("modalLogros"),
    modal: cerrarModal
  };
  Object.entries(CIERRES).forEach(([id, cierre]) =>
    $(id).addEventListener("click", (e) => { if (e.target === $(id)) cierre(); }));
  [["cerrarVisor", "modalVisor"], ["cerrarModal", "modal"], ["cerrarDonar", "modalDonar"], ["cerrarSoporte", "modalSoporte"], ["cerrarLogros", "modalLogros"], ["locCerrar", "modalLocales"]]
    .forEach(([boton, id]) => $(boton).addEventListener("click", CIERRES[id]));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const abierto = Object.keys(CIERRES).find((id) => !$(id).hidden);
      if (abierto) CIERRES[abierto]();
      return;
    }
    const flecha = e.key === "ArrowLeft" || e.key === "ArrowRight";
    if (flecha && !$("modalVisor").hidden) {
      irAVisor(estado.visorPos + (e.key === "ArrowRight" ? 1 : -1));
      return;
    }
    if (flecha && !$("modal").hidden && $("modalDonar").hidden && $("modalNacimiento").hidden && !e.target.closest("input, textarea, select")) {
      irASlide(estado.slide + (e.key === "ArrowRight" ? 1 : -1));
    }
  });

  let esperaBusqueda;
  $("buscador").addEventListener("input", (e) => {
    estado.busqueda = e.target.value;
    clearTimeout(esperaBusqueda);
    esperaBusqueda = setTimeout(renderGrid, 150); // evita redibujar la lista en cada tecla
  });
  $("filtroGenero").addEventListener("change", (e) => {
    const v = e.target.value;
    if (v === "+18" && !estado.mayor) {
      e.target.value = estado.genero;
      pedirEdad(() => { estado.genero = "+18"; e.target.value = "+18"; renderGrid(); });
      return;
    }
    estado.genero = v;
    renderGrid();
  });
  $("filtroPlataforma").addEventListener("change", (e) => { estado.plataforma = e.target.value; renderGrid(); });
  $("filtroPrecio").addEventListener("change", (e) => { estado.precio = e.target.value; renderGrid(); });
  $("orden").addEventListener("change", (e) => { estado.orden = e.target.value; renderGrid(); });

  $("limpiar").addEventListener("click", () => {
    Object.assign(estado, { busqueda: "", genero: "todos", plataforma: "todas", precio: "todos", orden: "madurez", soloFavoritos: false });
    $("buscador").value = "";
    $("filtroGenero").value = "todos";
    $("filtroPlataforma").value = "todas";
    $("filtroPrecio").value = "todos";
    $("orden").value = "madurez";
    renderGrid();
  });

  $("logo").addEventListener("click", (e) => { e.preventDefault(); $("limpiar").click(); window.scrollTo({ top: 0, behavior: "smooth" }); });
  $("btnFavoritos").addEventListener("click", () => { estado.soloFavoritos = !estado.soloFavoritos; renderGrid(); });
  $("btnTema").addEventListener("click", () => {
    estado.tema = estado.tema === "claro" ? "oscuro" : "claro";
    aplicarTema();
    sumar("tema");
  });
  $("btnSalir").addEventListener("click", () => {
    try {
      localStorage.removeItem(CLAVES.sesion);
      localStorage.removeItem(CLAVES.recordar18);
    } catch {}
    location.href = "login.html";
  });

  $("heroPrev").addEventListener("click", () => irAHero(hero.i - 1));
  $("heroNext").addEventListener("click", () => irAHero(hero.i + 1));
  $("heroBoton").addEventListener("click", () => abrirJuego(hero.lista[hero.i].id));
  document.addEventListener("visibilitychange", programarHero);

  $("grid").addEventListener("click", (e) => {
    const fav = e.target.closest("[data-fav]");
    if (fav) { e.stopPropagation(); alternarFavorito(Number(fav.dataset.fav)); return; }
    const tarjeta = e.target.closest(".tarjeta");
    if (tarjeta) abrirJuego(Number(tarjeta.dataset.id));
  });
  $("grid").addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.target.closest("[data-fav]")) return;
    const tarjeta = e.target.closest(".tarjeta");
    if (tarjeta) abrirJuego(Number(tarjeta.dataset.id));
  });

  $("montos").addEventListener("click", (e) => {
    const b = e.target.closest("[data-monto]");
    if (!b) return;
    $("montoOtro").value = "";
    $("donarError").hidden = true;
    marcarMonto(Number(b.dataset.monto));
  });
  $("montoOtro").addEventListener("input", (e) => {
    $("donarError").hidden = true;
    marcarMonto(e.target.value === "" ? null : parseFloat(e.target.value));
  });
  $("donarConfirmar").addEventListener("click", confirmarDonacion);
  $("donarSaltar").addEventListener("click", () => {
    const j = buscar(estado.juegoAbierto);
    cerrarDonacion();
    iniciarDescarga(j, estado.plataformaDescarga);
    mostrarToast("Descargando ⬇");
    sumar("descargas");
  });
  llenarFechaNacimiento();
  $("nacConfirmar").addEventListener("click", confirmarNacimiento);
  $("nacCancelar").addEventListener("click", cancelarNacimiento);
  $("modalFav").addEventListener("click", () => alternarFavorito(estado.juegoAbierto));

  $("modalDescargas").addEventListener("click", (e) => {
    const b = e.target.closest("[data-plataforma]");
    if (!b) return;
    const j = buscar(estado.juegoAbierto);
    const plataforma = b.dataset.plataforma;
    if (j.local) { descargarLocal(j, plataforma); sumar("descargas"); return; }
    if (j.precio > 0) { mostrarToast(`Agregado al carrito (simulado) para ${plataforma} 🛒`); return; }
    if (plataforma === "Web") {
      iniciarDescarga(j, plataforma);
      mostrarToast("Abriendo el juego en el navegador ▶");
      sumar("descargas");
      return;
    }
    abrirDonacion(j, plataforma);
  });

  $("carruselPrev").addEventListener("click", () => irASlide(estado.slide - 1));
  $("carruselNext").addEventListener("click", () => irASlide(estado.slide + 1));
  $("carruselPuntos").addEventListener("click", (e) => {
    const p = e.target.closest("[data-slide]");
    if (p) irASlide(Number(p.dataset.slide));
  });
  let inicioX = null, arrastro = false;
  $("carruselVentana").addEventListener("pointerdown", (e) => { inicioX = e.clientX; arrastro = false; });
  $("carruselVentana").addEventListener("pointerup", (e) => {
    if (inicioX === null) return;
    const dx = e.clientX - inicioX;
    inicioX = null;
    if (Math.abs(dx) > 40) { arrastro = true; irASlide(estado.slide + (dx < 0 ? 1 : -1)); }
  });
  $("carruselVentana").addEventListener("click", (e) => {
    if (arrastro) { arrastro = false; return; }
    if (e.target.closest(".slide img")) abrirVisor(estado.slide);
  });
  $("visorPrev").addEventListener("click", () => irAVisor(estado.visorPos - 1));
  $("visorNext").addEventListener("click", () => irAVisor(estado.visorPos + 1));
  $("carruselVentana").addEventListener("pointercancel", () => { inicioX = null; });

  $("modalEtiquetas").addEventListener("click", (e) => {
    const et = e.target.closest("[data-etiqueta]");
    if (!et) return;
    estado.busqueda = et.dataset.etiqueta;
    $("buscador").value = estado.busqueda;
    cerrarModal();
    renderGrid();
  });

  $("estrellasForm").addEventListener("click", (e) => {
    const b = e.target.closest("[data-valor]");
    if (b) marcarEstrellas(Number(b.dataset.valor));
  });
  $("resenaTexto").addEventListener("input", (e) => { $("resenaContador").textContent = `${e.target.value.length} / 500`; });
  $("formResena").addEventListener("submit", enviarResena);
  ["pointerdown", "beforeinput"].forEach((ev) => $("formResena").addEventListener(ev, guardiaResena));
  $("resenaCancelar").addEventListener("click", limpiarFormResena);
  $("resenasOrden").addEventListener("change", renderResenas);
  $("resenasLista").addEventListener("click", accionResena);

  $("btnSoporte").addEventListener("click", () => abrir("modalSoporte"));
  $("pieSoporte").addEventListener("click", () => abrir("modalSoporte"));
  $("btnLogros").addEventListener("click", () => {
    const img = $("logrosImg");
    if (img) img.src = "trofeo.svg";
    pintarLogros();
    abrir("modalLogros");
  });
  $("logrosReiniciar").addEventListener("click", () => {
    if (!confirm("¿Reiniciar tus logros y estadísticas?")) return;
    stats = statsBase();
    revisarLogros();
    pintarLogros();
  });
}

llenarSelects();
aplicarTema();
iniciarHero();
renderGrid();
iniciarEventos();
iniciarLocales();
pintarSoporte();
revisarLogros();
setTimeout(() => $("carga").classList.add("fuera"), CARGA_MS);
