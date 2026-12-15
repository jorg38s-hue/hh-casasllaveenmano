/* ==========================================================
   H&H | Casas Llave en Mano — Interacciones del sitio
   Lo editable está arriba: CONFIG y GALLERIES.
   Sin dependencias externas.
   ========================================================== */

/* ---------- 1. CONFIGURACIÓN ---------- */
const CONFIG = {
  // Número oficial de WhatsApp (formato internacional, solo dígitos).
  WHATSAPP_NUMBER: "56975355470",
};

// Etiquetas que se envían en el mensaje de WhatsApp.
const PROJECT_TYPES = {
  casa: "Casa llave en mano",
  ampliacion: "Ampliación residencial",
  local: "Local comercial u oficina",
};
const PROJECT_STATES = {
  planos: "Ya cuento con planos",
  remodelacion: "Es remodelación sin planos",
};

// Galerías del visor de fotos (páginas de proyecto).
// El orden debe coincidir con data-index en el HTML de cada página.
const LOCAL = "Habilitación de local comercial";
const GALLERIES = {
  local: [
    { src: "assets/obras/local-despues-3-1600.webp", w: 1200, h: 1600, caption: LOCAL, alt: "Barra del local terminada, con cubierta de madera y taburetes" },
    { src: "assets/obras/local-despues-2-1600.webp", w: 1200, h: 1600, caption: LOCAL, alt: "Cocina terminada con campana de acero inoxidable, cocina industrial y freidoras" },
    { src: "assets/obras/local-despues-1-1600.webp", w: 1200, h: 1600, caption: LOCAL, alt: "Zona de preparación terminada, con refrigerador, lavamanos y carro de bandejas" },
    { src: "assets/obras/local-despues-4-1600.webp", w: 1200, h: 1600, caption: LOCAL, alt: "Acceso del local pintado, con tablero eléctrico, extintor señalizado y escalera metálica" },
    { src: "assets/obras/local-antes-1-1600.webp", w: 1600, h: 1200, caption: LOCAL, alt: "Salón del local antes de la obra, con muros deteriorados y escombros bajo la escalera" },
    { src: "assets/obras/local-antes-2-1600.webp", w: 1600, h: 1200, caption: LOCAL, alt: "Acceso y escalera del local antes de la obra, con materiales acumulados" },
    { src: "assets/obras/local-antes-3-1600.webp", w: 1600, h: 1200, caption: LOCAL, alt: "Cocina antes de la obra, con muros ennegrecidos e instalaciones a la vista" },
    { src: "assets/obras/local-antes-4-1600.webp", w: 1600, h: 1200, caption: LOCAL, alt: "Zona de preparación antes de la obra, con equipos desmontados" },
  ],
  "casa-un-piso": [
    { src: "assets/obras/casa-un-piso-1600.webp", w: 1122, h: 1402, caption: "Casa de un piso", alt: "Casa de un piso con grandes ventanales y terraza de madera" },
  ],
  "casa-amplia": [
    { src: "assets/obras/casa-corredor-1600.webp", w: 1122, h: 1402, caption: "Casa amplia", alt: "Casa de un piso con corredor frontal de madera" },
  ],
  "casa-pequena": [
    { src: "assets/obras/casa-madera-1600.webp", w: 1122, h: 1402, caption: "Casa pequeña o cabaña", alt: "Casa pequeña con revestimiento de madera pintado en rojo" },
  ],
  ampliacion: [
    { src: "assets/obras/ampliacion-interior-1600.webp", w: 1122, h: 1402, caption: "Ampliación interior", alt: "Pasillo de una ampliación interior con acceso al patio" },
  ],
};

// Dock de navegación. "wide": solo se muestra en pantallas grandes.
const DOCK_ITEMS = [
  { label: "Inicio", href: "#inicio", icon: "home" },
  { label: "Servicios", href: "#servicios", icon: "tools" },
  { label: "Sobre nosotros", href: "#sobre-nosotros", icon: "about", wide: true },
  { label: "Cómo trabajamos", href: "#como-trabajamos", icon: "steps", wide: true },
  { label: "Proyectos", href: "#proyectos", icon: "projects" },
  { label: "Preguntas frecuentes", href: "#preguntas-frecuentes", icon: "help", wide: true, separator: true },
  { label: "WhatsApp", href: "https://wa.me/56975355470", icon: "whatsapp", external: true },
  { label: "Instagram", href: "https://www.instagram.com/hh.casasllaveenmano/", icon: "instagram", external: true, wide: true },
  { label: "Correo", href: "mailto:contacto@casasllaveenmano.cl", icon: "mail", wide: true, separator: true },
  { label: "Solicitar evaluación de obra", short: "Cotizar", href: "#contacto", icon: "quote", cta: true },
];
const DOCK_ICONS = {
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.6 17.4a1.4 1.4 0 0 0 2 2l5.7-5.7a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-.5-.5-2z"/>',
  about: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><path d="M16 5.5a3 3 0 0 1 0 5.6M18.5 19.5a5.2 5.2 0 0 0-3-4.7"/>',
  steps: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  projects: '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/><path d="M9 10h.01M15 10h.01"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17h.01"/>',
  whatsapp: '<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5A8.4 8.4 0 1 1 21 11.5z"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><path d="M17 7h.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6 8.5-6"/>',
  quote: '<path d="M9 4h6v3H9z"/><path d="M15 5.5h2.5A1.5 1.5 0 0 1 19 7v12.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5V7a1.5 1.5 0 0 1 1.5-1.5H9"/><path d="M9 12h6M9 16h4"/>',
};

/* ---------- 2. UTILIDADES ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function whatsappUrl(message) {
  return "https://wa.me/" + CONFIG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}

/* ---------- 3. NAVEGACIÓN ---------- */
function initNav() {
  const header = $("[data-header]");
  const nav = $("[data-nav]");
  const toggle = $("[data-nav-toggle]");
  const label = $("[data-nav-label]");
  const desktop = window.matchMedia("(min-width: 1241px)");

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Cerrar menú" : "Abrir menú";
    document.body.classList.toggle("no-scroll", open);
  };

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  desktop.addEventListener("change", (e) => { if (e.matches) setOpen(false); });

  // Sombra del header al hacer scroll
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Sección activa en el menú
  const links = $$(".nav-link", nav);
  const sections = links.filter((l) => l.getAttribute("href").startsWith("#")).map((l) => $(l.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        links.forEach((l) => {
          const active = l.getAttribute("href") === id;
          l.classList.toggle("is-active", active);
          if (active) l.setAttribute("aria-current", "location");
          else l.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => io.observe(s));
}

/* ---------- 4. FORMULARIO DE COTIZACIÓN ---------- */
function initQuoteForm() {
  const form = $("#quote-form");
  if (!form) return;
  const status = $("#form-status");
  const statusLink = $("[data-status-link]", status);
  const el = (name) => form.elements[name];

  const rules = {
    nombre: (v) => {
      const t = v.trim().replace(/\s+/g, " ");
      if (!t) return "Escribe tu nombre y apellido.";
      if (t.split(" ").length < 2 || t.length < 4) return "Escribe tu nombre y también tu apellido.";
      return "";
    },
    telefono: (v) => {
      const t = v.trim();
      if (!t) return "Escribe un teléfono o WhatsApp de contacto.";
      if (!/^[+\d\s().-]+$/.test(t)) return "Usa solo números, espacios y el signo +.";
      let digits = t.replace(/\D/g, "");
      const foreign = t.startsWith("+") && !digits.startsWith("56");
      if (foreign) return digits.length >= 8 && digits.length <= 15 ? "" : "Revisa el número: parece incompleto.";
      if (digits.startsWith("56") && digits.length === 11) digits = digits.slice(2);
      return digits.length === 9 ? "" : "Ingresa un número válido, por ejemplo +56 9 1234 5678.";
    },
    correo: (v) => {
      const t = v.trim();
      if (!t) return "Escribe tu correo electrónico.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t) ? "" : "Revisa el correo; por ejemplo nombre@correo.cl.";
    },
    tipo: (v) => (PROJECT_TYPES[v] ? "" : "Selecciona el tipo de proyecto."),
    comuna: (v) => (v.trim().length >= 2 ? "" : "Indica la comuna donde se ubica la obra."),
    superficie: () => {
      const input = el("superficie");
      if (input.validity.badInput) return "Ingresa solo números (por ejemplo 85 o 85,5).";
      const raw = input.value.trim();
      if (!raw) return "Indica la superficie aproximada en m².";
      const n = Number(raw);
      if (!Number.isFinite(n) || n <= 0) return "La superficie debe ser un número mayor que 0.";
      if (n > 1000000) return "Revisa la superficie: el valor es demasiado alto.";
      return "";
    },
    estado: (v) => (PROJECT_STATES[v] ? "" : "Selecciona el estado del proyecto."),
  };

  const validate = (name) => {
    const field = el(name);
    const msg = rules[name](field.value);
    $("#f-" + name + "-err").textContent = msg;
    field.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  };

  Object.keys(rules).forEach((name) => {
    const field = el(name);
    const evt = field.tagName === "SELECT" ? "change" : "blur";
    field.addEventListener(evt, () => { if (field.value || field.getAttribute("aria-invalid")) validate(name); });
    field.addEventListener("input", () => { if (field.getAttribute("aria-invalid") === "true") validate(name); });
  });


  // Botones de servicio: preseleccionan el tipo de proyecto
  $$("[data-service]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const type = btn.dataset.service;
      if (!PROJECT_TYPES[type]) return;
      el("tipo").value = type;
      validate("tipo");
      const first = ["nombre", "telefono", "correo", "comuna", "superficie", "estado"].map(el).find((f) => !f.value);
      // Se enfoca después del desplazamiento del ancla
      setTimeout(() => (first || el("nombre")).focus({ preventScroll: true }), prefersReducedMotion() ? 0 : 600);
    })
  );

  // Llegada desde una página de proyecto: index.html?tipo=local#contacto
  const tipoParam = new URLSearchParams(window.location.search).get("tipo");
  if (PROJECT_TYPES[tipoParam]) el("tipo").value = tipoParam;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const results = Object.keys(rules).map((name) => [name, validate(name)]);
    const firstInvalid = results.find(([, ok]) => !ok);
    if (firstInvalid) {
      el(firstInvalid[0]).focus();
      return;
    }

    const superficie = Number(el("superficie").value).toLocaleString("es-CL", { maximumFractionDigits: 2 });
    const descripcion = el("descripcion").value.trim();
    const message = [
      "Hola H&H, me gustaría solicitar una evaluación de obra.",
      "Nombre y apellido: " + el("nombre").value.trim().replace(/\s+/g, " "),
      "Teléfono: " + el("telefono").value.trim(),
      "Correo electrónico: " + el("correo").value.trim(),
      "Tipo de proyecto: " + PROJECT_TYPES[el("tipo").value],
      "Comuna: " + el("comuna").value.trim(),
      "Superficie aproximada: " + superficie + " m²",
      "Estado del proyecto: " + PROJECT_STATES[el("estado").value],
      "Descripción: " + (descripcion || "(sin descripción)"),
    ].join("\n");

    const url = whatsappUrl(message);
    statusLink.href = url;
    const win = window.open(url, "_blank");
    if (win) win.opener = null;

    // Se conservan los datos: el formulario solo se oculta.
    form.hidden = true;
    status.hidden = false;
    status.focus({ preventScroll: true });
    scrollToTarget(status, { block: "center" });
  });

  $("[data-status-back]", status).addEventListener("click", () => {
    status.hidden = true;
    form.hidden = false;
    el("nombre").focus();
  });
}

/* ---------- 5. SERVICIOS: CARRUSEL COVERFLOW ----------
   Adaptación sin dependencias de smoothui/coverflow-carousel:
   tarjetas en 3D, flechas, puntos, teclado y arrastre. */
function initCoverflow() {
  const root = $("[data-coverflow]");
  if (!root) return;
  const stage = $("[data-cf-stage]", root);
  const items = $$("[data-cf-item]", root);
  const dots = $$("[data-cf-dot]", root);
  const live = $("[data-cf-live]", root);
  const controls = $("[data-cf-controls]", root);
  const total = items.length;
  if (total < 2) return;

  const ROTATION = 38;
  const DEPTH = 170;
  const SCALE_STEP = 0.12;
  const MIN_SCALE = 0.4;
  let active = 0;
  let dragX = 0;

  root.tabIndex = 0;
  controls.hidden = false;
  stage.classList.add("is-ready");

  // Desplazamiento circular: con 3 tarjetas siempre queda una a cada lado
  const offsetOf = (i) => {
    const half = Math.floor(total / 2);
    return ((i - active + total + half) % total) - half;
  };

  const layout = () => {
    const reduced = prefersReducedMotion();
    const cardW = items[0].offsetWidth || 360;
    const spacing = cardW * (window.innerWidth < 640 ? 0.66 : 0.8);
    items.forEach((item, i) => {
      const o = offsetOf(i);
      const abs = Math.abs(o);
      const x = o * spacing + dragX * (reduced ? 0 : 0.35);
      const isActive = o === 0;
      item.style.transform = reduced
        ? `translateX(${x}px)`
        : `translateX(${x}px) translateZ(${-abs * DEPTH}px) rotateY(${-o * ROTATION}deg) scale(${Math.max(1 - abs * SCALE_STEP, MIN_SCALE)})`;
      item.style.zIndex = String(total - abs);
      item.style.opacity = abs > 3 ? "0" : "1";
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-hidden", String(!isActive));
      item.inert = !isActive;
    });
    dots.forEach((d, i) => {
      if (i === active) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
  };

  const goTo = (i, announce = true) => {
    active = ((i % total) + total) % total;
    layout();
    if (announce) live.textContent = `Servicio ${active + 1} de ${total}: ${$("h3", items[active]).textContent}`;
  };

  $("[data-cf-prev]", root).addEventListener("click", () => goTo(active - 1));
  $("[data-cf-next]", root).addEventListener("click", () => goTo(active + 1));
  dots.forEach((d) => d.addEventListener("click", () => goTo(Number(d.dataset.cfDot))));
  root.addEventListener("keydown", (e) => {
    if (e.target.closest("a, button") && !e.target.closest("[data-cf-controls]")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(active + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(active - 1); }
  });

  // Tocar una tarjeta lateral la trae al centro
  let suppressClick = false;
  items.forEach((item, i) =>
    item.addEventListener("click", () => {
      if (suppressClick) return;
      if (!item.classList.contains("is-active")) goTo(i);
    })
  );

  // Arrastre / deslizamiento
  let startX = null;
  let startT = 0;
  stage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    if (e.target.closest("a, button") && e.target.closest(".is-active")) return;
    startX = e.clientX;
    startT = performance.now();
    dragX = 0;
  });
  window.addEventListener("pointermove", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (!stage.classList.contains("is-dragging") && Math.abs(dx) > 8) {
      stage.classList.add("is-dragging");
    }
    if (stage.classList.contains("is-dragging")) {
      dragX = dx;
      layout();
    }
  });
  const endDrag = (e) => {
    if (startX === null) return;
    const dx = (e.clientX ?? startX) - startX;
    const velocity = dx / Math.max(1, performance.now() - startT); // px/ms
    const wasDragging = stage.classList.contains("is-dragging");
    startX = null;
    dragX = 0;
    stage.classList.remove("is-dragging");
    if (!wasDragging) return;
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 0);
    if (dx < -70 || velocity < -0.5) goTo(active + 1);
    else if (dx > 70 || velocity > 0.5) goTo(active - 1);
    else layout();
  };
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  window.addEventListener("resize", () => layout(), { passive: true });
  goTo(0, false);
}

/* ---------- 6. DOCK DE NAVEGACIÓN ----------
   Adaptación sin dependencias de unlumen-ui/dock:
   aumento gaussiano con resorte al acercar el mouse y etiqueta flotante. */
function initDock() {
  const page = document.body.dataset.page;
  const onHome = !page;
  // Enlaces a la portada desde la raíz: evita la redirección /index.html -> / y funciona también en la 404.
  const home = "/";
  const resolve = (href) => (href.startsWith("#") && !onHome ? home + href : href);

  const wrap = document.createElement("nav");
  wrap.className = "dock-wrap";
  wrap.setAttribute("aria-label", "Accesos rápidos");
  const dock = document.createElement("div");
  dock.className = "dock";
  const list = document.createElement("ul");
  list.className = "dock-list";
  list.setAttribute("role", "list");

  DOCK_ITEMS.forEach((item) => {
    const li = document.createElement("li");
    li.className = "dock-item" + (item.cta ? " is-cta" : "");
    if (item.wide) li.dataset.dockWide = "";
    const a = document.createElement("a");
    a.className = "dock-link";
    a.href = resolve(item.href);
    a.setAttribute("aria-label", item.label);
    a.dataset.label = item.label;
    if (item.external) { a.target = "_blank"; a.rel = "noopener"; }
    a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${DOCK_ICONS[item.icon]}</svg>`;
    const label = document.createElement("span");
    label.className = "dock-label";
    label.setAttribute("aria-hidden", "true");
    label.textContent = item.short || item.label;
    li.append(a, label);
    list.append(li);
    if (item.separator) {
      const sep = document.createElement("li");
      sep.className = "dock-sep";
      sep.setAttribute("aria-hidden", "true");
      list.append(sep);
    }
  });

  const tip = document.createElement("div");
  tip.className = "dock-tip";
  tip.setAttribute("aria-hidden", "true");
  tip.innerHTML = '<span></span><svg viewBox="0 0 8 4"><path d="M0 0L4 4L8 0"/></svg>';
  dock.append(list, tip);
  wrap.append(dock);
  document.body.append(wrap);
  document.body.classList.add("has-dock");

  const cells = $$(".dock-item", list);
  const links = cells.map((c) => $(".dock-link", c));

  /* --- Aumento con resorte (solo mouse en pantallas grandes) --- */
  const SIZE = 44;
  const MAGNIFICATION = 1.7;
  const DISTANCE = 120;
  const SPRING = { stiffness: 400, damping: 25, mass: 0.4 };
  const canMagnify = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 761px)");
  const state = cells.map(() => ({ x: SIZE, v: 0, target: SIZE }));
  let mouseX = Infinity;
  let raf = 0;
  let last = 0;
  let hovered = null;

  const gaussian = (d) => (MAGNIFICATION - 1) * Math.exp(-(d * d) / (2 * DISTANCE * DISTANCE)) + 1;

  const setTargets = () => {
    cells.forEach((cell, i) => {
      if (mouseX === Infinity) { state[i].target = SIZE; return; }
      const r = cell.getBoundingClientRect();
      state[i].target = SIZE * gaussian(Math.abs(mouseX - (r.left + r.width / 2)));
    });
  };

  const placeTip = () => {
    if (!hovered) return;
    const dr = dock.getBoundingClientRect();
    const lr = hovered.getBoundingClientRect();
    tip.style.left = lr.left - dr.left + lr.width / 2 + "px";
    tip.style.bottom = dr.bottom - lr.top + 8 + "px";
  };

  const tick = (t) => {
    const dt = Math.min(0.032, (t - (last || t)) / 1000) || 0.016;
    last = t;
    setTargets();
    let moving = false;
    state.forEach((s, i) => {
      if (prefersReducedMotion()) { s.x = s.target; s.v = 0; }
      else {
        // Integración en pasos pequeños para que el resorte sea estable
        const steps = Math.ceil(dt / 0.004);
        const h = dt / steps;
        for (let k = 0; k < steps; k++) {
          const a = (-SPRING.stiffness * (s.x - s.target) - SPRING.damping * s.v) / SPRING.mass;
          s.v += a * h;
          s.x += s.v * h;
        }
      }
      if (Math.abs(s.x - s.target) > 0.05 || Math.abs(s.v) > 0.05) moving = true;
      else { s.x = s.target; s.v = 0; }
      cells[i].style.setProperty("--dock-size", s.x.toFixed(2) + "px");
      cells[i].style.setProperty("--dock-w", s.x.toFixed(2) + "px");
    });
    placeTip();
    raf = moving || hovered ? requestAnimationFrame(tick) : 0;
    if (!raf) last = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

  dock.addEventListener("mousemove", (e) => {
    if (!canMagnify.matches) return;
    mouseX = e.clientX;
    kick();
  });
  dock.addEventListener("mouseleave", () => { mouseX = Infinity; kick(); });
  canMagnify.addEventListener("change", () => {
    mouseX = Infinity;
    cells.forEach((c) => { c.style.removeProperty("--dock-size"); c.style.removeProperty("--dock-w"); });
    state.forEach((s) => { s.x = s.target = SIZE; s.v = 0; });
  });

  /* --- Etiqueta flotante (mouse y teclado) --- */
  const showTip = (link) => {
    hovered = link;
    $("span", tip).textContent = link.dataset.label;
    placeTip();
    tip.classList.add("is-visible");
    kick();
  };
  const hideTip = () => { hovered = null; tip.classList.remove("is-visible"); };
  links.forEach((link) => {
    link.addEventListener("mouseenter", () => showTip(link));
    link.addEventListener("mouseleave", hideTip);
    link.addEventListener("focus", () => { if (link.matches(":focus-visible")) showTip(link); });
    link.addEventListener("blur", hideTip);
  });

  /* --- Ocultar mientras se escribe en el formulario (teclado del celular) --- */
  const form = $("#quote-form");
  if (form) {
    form.addEventListener("focusin", (e) => {
      if (e.target.matches("input, select, textarea")) wrap.classList.add("is-hidden");
    });
    form.addEventListener("focusout", () => {
      setTimeout(() => {
        if (!form.contains(document.activeElement)) wrap.classList.remove("is-hidden");
      }, 50);
    });
  }

  /* --- Sección activa --- */
  if (!onHome || !("IntersectionObserver" in window)) return;
  const map = links
    .map((l) => [l, l.getAttribute("href")])
    .filter(([, h]) => h.startsWith("#"))
    .map(([l, h]) => [l, $(h)])
    .filter(([, sec]) => sec);
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        map.forEach(([l, sec]) => {
          const on = sec === en.target;
          l.classList.toggle("is-active", on && !l.closest(".is-cta"));
          if (on) l.setAttribute("aria-current", "location");
          else l.removeAttribute("aria-current");
        });
      }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  map.forEach(([, sec]) => io.observe(sec));
}

/* ---------- 7. VISOR DE FOTOS ---------- */
function initLightbox() {
  const box = $("[data-lightbox]");
  if (!box || typeof box.showModal !== "function") return;
  const img = $("[data-lb-img]", box);
  const caption = $("[data-lb-caption]", box);
  const prev = $("[data-lb-prev]", box);
  const next = $("[data-lb-next]", box);
  let items = [];
  let index = 0;
  let trigger = null;

  const render = () => {
    const it = items[index];
    img.src = it.src;
    img.width = it.w;
    img.height = it.h;
    img.alt = it.alt;
    caption.textContent = items.length > 1 ? `${it.caption} · ${index + 1} de ${items.length}` : it.caption;
    prev.hidden = next.hidden = items.length < 2;
    // Precarga de la foto siguiente
    if (items.length > 1) new Image().src = items[(index + 1) % items.length].src;
  };
  const go = (step) => { index = (index + step + items.length) % items.length; render(); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-gallery]");
    if (!t) return;
    items = GALLERIES[t.dataset.gallery] || [];
    if (!items.length) return;
    index = Math.min(Number(t.dataset.index) || 0, items.length - 1);
    trigger = t;
    render();
    box.showModal();
    document.body.classList.add("no-scroll");
  });

  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));
  $("[data-lb-close]", box).addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => {
    if (e.target === box || e.target.classList.contains("lightbox-inner")) box.close();
  });
  box.addEventListener("keydown", (e) => {
    if (items.length < 2) return;
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  });
  box.addEventListener("close", () => {
    document.body.classList.remove("no-scroll");
    img.removeAttribute("src");
    if (trigger) trigger.focus();
  });

  // Deslizar con el dedo
  let x0 = null;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null || items.length < 2) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    x0 = null;
  });
}

/* ---------- 7b. GALERÍA DEL PROYECTO (foto grande con flechas) ---------- */
function initSlider() {
  $$("[data-slider]").forEach((slider) => {
    const items = GALLERIES[slider.dataset.slider] || [];
    if (items.length < 2) return;
    const img = $("[data-slider-img]", slider);
    const view = $(".slider-view", slider);
    const current = $("[data-slider-current]", slider);
    const thumbs = $$("[data-slider-go]", slider);
    const reduce = prefersReducedMotion();
    let index = 0;
    let token = 0;

    const show = (i) => {
      index = (i + items.length) % items.length;
      const it = items[index];
      const small = it.src.replace("-1600.webp", "-800.webp");
      const my = ++token;
      const swap = () => {
        if (my !== token) return;
        img.srcset = `${small} 800w, ${it.src} 1600w`;
        img.src = it.src;
        img.alt = it.alt;
        slider.classList.remove("is-changing");
      };
      view.dataset.index = String(index);
      current.textContent = String(index + 1);
      thumbs.forEach((t, k) => {
        if (k === index) {
          t.setAttribute("aria-current", "true");
          // Solo desplaza la tira de miniaturas, nunca la página
          const strip = t.closest("ul");
          const li = t.parentElement;
          strip.scrollTo({ left: li.offsetLeft - (strip.clientWidth - li.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
        } else t.removeAttribute("aria-current");
      });
      if (reduce) return swap();
      slider.classList.add("is-changing");
      // Espera a que la foto esté cargada y a que termine el fundido de salida
      const pre = new Image();
      pre.src = innerWidth > 800 ? it.src : small;
      Promise.all([
        pre.decode ? pre.decode().catch(() => {}) : Promise.resolve(),
        new Promise((r) => setTimeout(r, 220)),
      ]).then(swap);
    };

    $("[data-slider-prev]", slider).addEventListener("click", () => show(index - 1));
    $("[data-slider-next]", slider).addEventListener("click", () => show(index + 1));
    thumbs.forEach((t) => t.addEventListener("click", () => show(Number(t.dataset.sliderGo))));
    slider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1); }
    });

    // Deslizar con el dedo; si fue un deslizamiento, no se abre el visor
    const stage = $(".slider-stage", slider);
    let x0 = null, y0 = 0, swiped = false;
    stage.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; swiped = false; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { swiped = true; show(index + (dx < 0 ? 1 : -1)); }
      x0 = null;
    });
    view.addEventListener("click", (e) => { if (swiped) { e.stopPropagation(); swiped = false; } }, true);
  });
}

/* ---------- 7b. DESPLAZAMIENTO SUAVE (Lenis) ---------- */
/* Solo con rueda o trackpad: en pantallas táctiles el desplazamiento sigue siendo el nativo (syncTouch: false).
   Con «reducir movimiento» activado no se inicia y el sitio usa el desplazamiento normal del navegador. */
const SMOOTH_SCROLL = { duration: 1.1, lerp: 0.1 };
let lenis = null;

function initSmoothScroll() {
  if (typeof window.Lenis !== "function" || prefersReducedMotion()) return;

  // «lerp» suaviza la rueda; «duration» se usa en los saltos a secciones (Lenis ignora lerp si ambos van juntos).
  lenis = new window.Lenis({
    lerp: SMOOTH_SCROLL.lerp,
    smoothWheel: true,
    syncTouch: false,
    allowNestedScroll: true, // menús, textarea y carruseles con scroll propio siguen funcionando
    autoRaf: false,
    anchors: false,
  });

  // Integración con requestAnimationFrame: un único bucle que avanza Lenis en cada frame
  const raf = (time) => {
    if (lenis) lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  // Menú móvil y visor de fotos bloquean el scroll con body.no-scroll: Lenis se pausa mientras tanto
  const sync = () => {
    if (!lenis) return;
    if (document.body.classList.contains("no-scroll")) lenis.stop();
    else lenis.start();
  };
  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  sync();

  // Si el usuario activa «reducir movimiento» con la página abierta, se vuelve al scroll nativo
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
    if (e.matches && lenis) { lenis.destroy(); lenis = null; }
  });

  // Enlaces internos (#seccion, o index.html#seccion estando en la portada)
  const samePage = (url) => {
    const clean = (p) => p.replace(/\/index\.html$/, "/");
    return url.origin === location.origin && clean(url.pathname) === clean(location.pathname) && url.search === location.search;
  };
  document.addEventListener("click", (e) => {
    if (!lenis || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href*='#']");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (!url.hash || !samePage(url)) return;
    const id = decodeURIComponent(url.hash.slice(1));
    const target = id ? document.getElementById(id) : document.documentElement;
    if (!target) return;
    e.preventDefault();
    sync(); // el menú móvil se cierra en este mismo clic: reactiva Lenis antes de desplazar
    scrollToTarget(target);
    if (location.hash !== url.hash) history.pushState(null, "", url.hash);
    // Igual que un ancla nativa: el foco pasa al destino si es enfocable (p. ej. «Saltar al contenido»)
    if (target.matches("[tabindex], a[href], button, input, select, textarea")) target.focus({ preventScroll: true });
  });
}

/* Desplaza hasta un elemento con Lenis si está activo; si no, con el scroll nativo del navegador. */
function scrollToTarget(target, { block = "start" } = {}) {
  if (lenis) {
    let offset = 0;
    if (block === "center") {
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      offset = pad - Math.max(0, (window.innerHeight - target.getBoundingClientRect().height) / 2);
    }
    lenis.scrollTo(target, { offset, duration: SMOOTH_SCROLL.duration, lerp: 0 });
    return;
  }
  target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block });
}

/* ---------- 7c. PARALLAX SUAVE EN FOTOGRAFÍAS PRINCIPALES ---------- */
/* Solo mueve la imagen dentro de su marco (overflow: hidden); textos y navegación no se tocan. */
function initParallax() {
  const imgs = $$("[data-parallax]");
  if (!imgs.length || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
  const items = imgs.map((img) => ({
    img,
    frame: img.closest("[data-parallax-frame]") || img.parentElement,
    strength: parseFloat(img.dataset.parallax) || 0.05,
    on: false,
  }));
  let queued = false;

  const update = () => {
    queued = false;
    const vh = window.innerHeight;
    items.forEach((it) => {
      if (!it.on) return;
      const r = it.frame.getBoundingClientRect();
      // -1 (marco bajo la pantalla) … 0 (centrado) … 1 (marco sobre la pantalla)
      const p = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2)));
      it.img.style.translate = `0 ${(p * it.strength * r.height).toFixed(2)}px`;
    });
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const it = items.find((i) => i.frame === en.target);
      if (it) it.on = en.isIntersecting;
    });
    queue();
  });
  items.forEach((it) => io.observe(it.frame));
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);

  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
    if (!e.matches) return;
    window.removeEventListener("scroll", queue);
    window.removeEventListener("resize", queue);
    io.disconnect();
    items.forEach((it) => { it.img.style.translate = ""; delete it.img.dataset.parallax; });
  });
}

/* ---------- 7d. RESORTE (equivalente a useSpring de Motion) ---------- */
/* Simula un resorte masa-muelle por frames; llama a onUpdate(valor) hasta quedar en reposo. */
function createSpring({ stiffness = 100, damping = 10, mass = 1, from = 0, onUpdate }) {
  let x = from, v = 0, target = from, raf = 0, last = 0;
  const step = (now) => {
    let dt = Math.min(0.064, (now - last) / 1000 || 0.016);
    last = now;
    // subpasos de 1/240 s para que resortes rígidos se mantengan estables
    while (dt > 0) {
      const h = Math.min(dt, 1 / 240);
      const a = (-stiffness * (x - target) - damping * v) / mass;
      v += a * h;
      x += v * h;
      dt -= h;
    }
    if (Math.abs(v) < 0.01 && Math.abs(target - x) < 0.01) {
      x = target; v = 0; raf = 0;
      onUpdate(x);
      return;
    }
    onUpdate(x);
    raf = requestAnimationFrame(step);
  };
  return {
    set(value) {
      target = value;
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    },
    jump(value) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0; x = target = value; v = 0;
      onUpdate(x);
    },
    get value() { return x; },
  };
}

/* ---------- 7e. CIFRAS ANIMADAS (adaptación de Magic UI · Number Ticker) ---------- */
/* Cuenta desde 0 hasta data-number-ticker al entrar en pantalla (una vez), con resorte damping 60 / stiffness 100.
   El HTML ya trae el número final: sin JS o con «reducir movimiento» se ve directamente. */
function initNumberTicker() {
  const els = $$("[data-number-ticker]");
  if (!els.length || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
  const fmt = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 });

  els.forEach((el) => {
    const value = Number(el.dataset.numberTicker) || 0;
    const start = Number(el.dataset.start) || 0;
    const delay = Number(el.dataset.delay) || 0;
    const spring = createSpring({ stiffness: 100, damping: 60, from: start, onUpdate: (n) => { el.textContent = fmt.format(Math.round(n)); } });
    el.textContent = fmt.format(start);
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((en) => en.isIntersecting)) return;
      io.disconnect();
      setTimeout(() => spring.set(value), delay * 1000);
    });
    io.observe(el);
  });
}

/* ---------- 7f. CAMPOS DEL FORMULARIO (adaptación de Skiper UI · Skiper106 Smooth Input) ---------- */
/* Cursor que se desliza con resorte (stiffness 500, damping 30, mass 0.5) en lugar de saltar.
   Solo en campos de texto y teléfono: el navegador no expone la posición del cursor en email y number. */
function initSmoothInputs() {
  const inputs = $$('.quote-form input[type="text"], .quote-form input[type="tel"]');
  if (!inputs.length) return;
  const reduced = prefersReducedMotion();
  const canvas = document.createElement("canvas").getContext("2d");

  inputs.forEach((input) => {
    const wrap = document.createElement("div");
    wrap.className = "smooth-input";
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);
    const caret = document.createElement("span");
    caret.className = "smooth-caret";
    caret.setAttribute("aria-hidden", "true");
    wrap.appendChild(caret);
    input.classList.add("has-smooth-caret");

    const spring = createSpring({ stiffness: 500, damping: 30, mass: 0.5, onUpdate: (x) => { caret.style.translate = `${x.toFixed(2)}px -50%`; } });
    let shown = false;

    const measure = (text) => {
      const s = getComputedStyle(input);
      canvas.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
      const spacing = parseFloat(s.letterSpacing) || 0;
      return canvas.measureText(text).width + spacing * text.length;
    };

    const update = () => {
      if (document.activeElement !== input) return;
      const startSel = input.selectionStart ?? input.value.length;
      const endSel = input.selectionEnd ?? startSel;
      const index = input.selectionDirection === "backward" ? startSel : endSel;
      const s = getComputedStyle(input);
      const left = (parseFloat(s.paddingLeft) || 0) + (parseFloat(s.borderLeftWidth) || 0);
      const right = input.clientWidth + (parseFloat(s.borderLeftWidth) || 0) - (parseFloat(s.paddingRight) || 0);
      const x = Math.min(left + measure(input.value.slice(0, index)) - input.scrollLeft, right);
      const visible = startSel === endSel && x >= left - 1;
      caret.classList.toggle("is-visible", visible);
      if (!shown || reduced) spring.jump(x); // al enfocar aparece en su sitio, sin deslizarse desde el borde
      else spring.set(x);
      shown = true;
    };
    const queue = () => requestAnimationFrame(update);

    input.addEventListener("focus", () => { shown = false; queue(); });
    input.addEventListener("blur", () => { caret.classList.remove("is-visible"); shown = false; });
    input.addEventListener("input", queue);
    input.addEventListener("keydown", queue);
    input.addEventListener("pointerup", queue);
    input.addEventListener("scroll", queue);
    document.addEventListener("selectionchange", () => { if (document.activeElement === input) queue(); });
    window.addEventListener("resize", queue);
    if (document.fonts) document.fonts.ready.then(queue);
  });
}

/* ---------- 8. APARICIÓN AL HACER SCROLL ---------- */
function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    items.forEach((i) => i.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((i) => io.observe(i));
}

/* ---------- 8a. TÍTULOS (adaptación de SmoothUI · Reveal Text) ---------- */
/* Fundido + desplazamiento de 24 px hacia arriba en 0,25 s, una sola vez al entrar en pantalla. */
function initRevealText() {
  const titles = $$("[data-reveal-text]");
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    titles.forEach((t) => t.classList.add("is-revealed"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-revealed");
          io.unobserve(en.target);
        }
      })
  );
  titles.forEach((t) => io.observe(t));
}

/* ---------- 8b. DESENFOQUE A NÍTIDO (Focus Blur Resolve) ---------- */
/* ---------- 8c. CÓMO TRABAJAMOS (adaptación de Unlumen UI · Hover Expand) ---------- */
function initHoverExpand() {
  $$("[data-hover-expand]").forEach((list) => {
    const rows = $$(".hx-row", list);
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    // En pantallas táctiles el primer paso parte abierto, para que la foto y el texto se descubran.
    let pinned = canHover.matches ? null : 0;
    const set = (idx) => {
      list.classList.toggle("has-active", idx !== null);
      rows.forEach((row, i) => {
        const open = i === idx;
        row.classList.toggle("is-open", open);
        row.querySelector(".hx-trigger").setAttribute("aria-expanded", String(open));
        row.querySelector(".hx-panel").inert = !open;
      });
    };
    rows.forEach((row, i) => {
      row.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") set(i); });
      row.querySelector(".hx-trigger").addEventListener("click", () => {
        pinned = pinned === i ? null : i;
        set(pinned);
      });
    });
    list.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") set(pinned); });
    set(pinned);
  });
}

function splitWords(el) {
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 1) return walk(child);
      if (child.nodeType !== 3 || !child.textContent.trim()) return;
      const frag = document.createDocumentFragment();
      child.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) return frag.append(part);
        const w = document.createElement("span");
        w.className = "fbr-word";
        w.style.setProperty("--i", i++);
        w.textContent = part;
        frag.append(w);
      });
      child.replaceWith(frag);
    });
  };
  walk(el);
}

function initFocusBlur() {
  $$("[data-fbr-words]").forEach(splitWords);
  $$("[data-place-words]").forEach(splitWords); // ubicación en tarjetas: se resuelve al hover (CSS)
  const items = $$("[data-fbr], [data-fbr-words]");
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    items.forEach((i) => i.classList.add("is-resolved"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-resolved");
        io.unobserve(en.target);
      }),
    { threshold: 0.3 }
  );
  items.forEach((i) => io.observe(i));
}

/* ---------- 9. TEMA CLARO / OSCURO ---------- */
function initTheme() {
  const root = document.documentElement;
  const buttons = $$("[data-theme-toggle]");
  const meta = $('meta[name="theme-color"]');
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  const sync = () => {
    const dark = root.dataset.theme === "dark";
    const text = dark ? "Activar modo claro" : "Activar modo oscuro";
    buttons.forEach((b) => {
      b.setAttribute("aria-pressed", String(dark));
      b.title = text;
      const label = b.querySelector("[data-theme-label]");
      if (label) label.textContent = text;
    });
    if (meta) meta.content = dark ? "#1C1E1F" : "#3A3D3F";
  };
  const apply = (theme) => {
    root.dataset.theme = theme;
    sync();
  };
  if (root.dataset.theme !== "dark") root.dataset.theme = "light";
  sync();

  // Adaptación de Magic UI · Animated Theme Toggler (variante "circle", 400 ms)
  const DURATION = 400;
  let busy = false;
  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      if (busy) return;
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("hh-theme", next); } catch (e) { /* sin almacenamiento */ }
      if (reduce.matches) return apply(next);
      if (typeof document.startViewTransition !== "function") {
        root.classList.add("theme-fading");
        apply(next);
        setTimeout(() => root.classList.remove("theme-fading"), 400);
        return;
      }
      // Coordenadas en % del viewport (evita desfases con escalas de pantalla fraccionarias)
      const w = innerWidth, h = innerHeight;
      const r = b.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const max = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
      const at = `${(x / w) * 100}% ${(y / h) * 100}%`;
      const radius = `${(max / (Math.hypot(w, h) / Math.SQRT2)) * 100}%`;
      const clipPath = [`circle(0% at ${at})`, `circle(${radius} at ${at})`];

      busy = true;
      root.dataset.themeVt = "active";
      root.style.setProperty("--theme-vt-duration", `${DURATION}ms`);
      root.style.setProperty("--theme-vt-clip-from", clipPath[0]);
      const cleanup = () => {
        busy = false;
        delete root.dataset.themeVt;
        root.style.removeProperty("--theme-vt-duration");
        root.style.removeProperty("--theme-vt-clip-from");
      };
      const t = document.startViewTransition(() => apply(next));
      t.finished.finally(cleanup).catch(() => {});
      t.ready.then(() => {
        root.animate({ clipPath }, {
          duration: DURATION, easing: "ease-in-out", fill: "forwards",
          pseudoElement: "::view-transition-new(root)",
        });
      }).catch(() => {});
    })
  );

  // Si la persona no ha elegido un tema, se sigue la preferencia del sistema
  const os = window.matchMedia("(prefers-color-scheme: dark)");
  if (os.addEventListener) {
    os.addEventListener("change", (e) => {
      try { if (localStorage.getItem("hh-theme")) return; } catch (err) { /* */ }
      apply(e.matches ? "dark" : "light");
    });
  }
}

/* ---------- 10. BOTONES CON BRILLO (Shimmer Button) ---------- */
function initShimmer() {
  $$(".btn-shimmer").forEach((btn) => {
    if (btn.querySelector(".shimmer-wrap")) return;
    const wrap = document.createElement("span");
    wrap.className = "shimmer-wrap";
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML = '<span class="shimmer-spark"></span>';
    const backdrop = document.createElement("span");
    backdrop.className = "shimmer-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    btn.prepend(backdrop);
    btn.prepend(wrap);
  });
}

/* ---------- 11. CUADRÍCULA INTERACTIVA (Interactive Grid Pattern) ---------- */
function initGridPattern() {
  const NS = "http://www.w3.org/2000/svg";
  const SIZE = 40;
  $$("[data-grid-pattern]").forEach((host) => {
    const area = host.parentElement;
    let cols = 0;
    let rows = 0;
    let rects = [];
    let current = null;

    const build = () => {
      const c = Math.ceil(host.clientWidth / SIZE) + 1;
      const r = Math.ceil(host.clientHeight / SIZE) + 1;
      if (c === cols && r === rows) return;
      cols = c;
      rows = r;
      const svg = document.createElementNS(NS, "svg");
      svg.setAttribute("width", c * SIZE);
      svg.setAttribute("height", r * SIZE);
      const frag = document.createDocumentFragment();
      rects = [];
      for (let i = 0; i < c * r; i++) {
        const rect = document.createElementNS(NS, "rect");
        rect.setAttribute("x", (i % c) * SIZE + 0.5);
        rect.setAttribute("y", Math.floor(i / c) * SIZE + 0.5);
        rect.setAttribute("width", SIZE);
        rect.setAttribute("height", SIZE);
        frag.appendChild(rect);
        rects.push(rect);
      }
      svg.appendChild(frag);
      host.replaceChildren(svg);
      current = null;
    };
    const clear = () => {
      if (current) current.classList.toggle("is-hover", false);
      current = null;
    };

    build();
    if ("ResizeObserver" in window) new ResizeObserver(build).observe(host);

    area.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const box = host.getBoundingClientRect();
      const x = Math.floor((e.clientX - box.left + 1) / SIZE);
      const y = Math.floor((e.clientY - box.top + 1) / SIZE);
      const rect = x >= 0 && x < cols && y >= 0 && y < rows ? rects[y * cols + x] : null;
      if (rect === current) return;
      clear();
      if (rect) {
        rect.classList.add("is-hover");
        current = rect;
      }
    });
    area.addEventListener("pointerleave", clear);
  });
}

/* ---------- 12. INICIO ---------- */
document.documentElement.classList.replace("no-js", "js");
document.addEventListener("DOMContentLoaded", () => {
  const year = $("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
  // Ancho real de la página sin la barra de desplazamiento (para secciones a sangre)
  const setPageW = () => document.documentElement.style.setProperty("--page-w", `${document.documentElement.clientWidth}px`);
  setPageW();
  window.addEventListener("resize", setPageW);
  initSmoothScroll();
  initTheme();
  initShimmer();
  initNav();
  initQuoteForm();
  initCoverflow();
  initDock();
  initLightbox();
  initSlider();
  initReveal();
  initRevealText();
  initFocusBlur();
  initHoverExpand();
  initGridPattern();
  initParallax();
  initNumberTicker();
  initSmoothInputs();
});
