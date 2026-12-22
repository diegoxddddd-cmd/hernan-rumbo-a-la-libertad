/* =========================================================
   Rumbo a la Libertad — comportamiento común
   ========================================================= */
(function () {
  "use strict";
  const S = window.SITE;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const money = n => "S/ " + Number(n).toFixed(2);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Iconos ---------- */
  const ICON = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M8 7h8M8 11h6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  window.ICON = ICON;

  /* ---------- Enlaces de WhatsApp ---------- */
  function waLink(text) {
    return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text || "Hola Hernán, quiero información sobre los productos.");
  }
  window.waLink = waLink;

  /* ---------- Carrito (localStorage) ---------- */
  const KEY = "rumbo_cart_v1";
  const Cart = {
    read() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } },
    write(items) { localStorage.setItem(KEY, JSON.stringify(items)); Cart.badge(); document.dispatchEvent(new CustomEvent("cart:change")); },
    add(id, qty) {
      const items = Cart.read();
      const it = items.find(i => i.id === id);
      if (it) it.qty = Math.min(99, it.qty + qty); else items.push({ id, qty });
      Cart.write(items);
    },
    set(id, qty) {
      let items = Cart.read();
      if (qty <= 0) items = items.filter(i => i.id !== id);
      else { const it = items.find(i => i.id === id); if (it) it.qty = Math.min(99, qty); }
      Cart.write(items);
    },
    clear() { Cart.write([]); },
    detailed() {
      return Cart.read().map(i => {
        const p = window.PRODUCTOS.find(x => x.id === i.id);
        return p ? Object.assign({}, p, { qty: i.qty, subtotal: p.precio * i.qty }) : null;
      }).filter(Boolean);
    },
    count() { return Cart.read().reduce((a, i) => a + i.qty, 0); },
    total() { return Cart.detailed().reduce((a, i) => a + i.subtotal, 0); },
    badge() {
      $$(".cart-count").forEach(el => { const n = Cart.count(); el.textContent = n; el.dataset.empty = n === 0; });
    }
  };
  window.Cart = Cart;
  window.money = money;
  window.esc = esc;

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(html) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.innerHTML = html;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 3800);
  }
  window.toast = toast;

  /* ---------- Cabecera y pie ---------- */
  const NAV = [
    ["index.html", "Inicio"],
    ["tienda.html", "Tienda"],
    ["nosotros.html", "Hernán y su equipo"],
    ["emprende.html", "Emprende"],
    ["contacto.html", "Tienda Sicuani"]
  ];
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  function header() {
    const links = NAV.map(([h, t]) => `<a href="${h}"${page === h ? ' aria-current="page"' : ""}>${t}</a>`).join("");
    const drawerLinks = NAV.map(([h, t], i) => `<a href="${h}">${i === 0 ? t : t.replace(/(\S+)$/, "<em>$1</em>")}</a>`).join("");
    return `
<a class="skip-link" href="#main">Saltar al contenido</a>
<div class="announce" aria-label="Avisos">
  <div class="announce__track">
    ${["Centro de Servicio DXN en Sicuani", "Pedidos por WhatsApp " + S.telefono, "Pago contra entrega en Sicuani y Cusco", "Envíos a todo el Perú", "10 años acompañando emprendedores"].concat(["Centro de Servicio DXN en Sicuani", "Pedidos por WhatsApp " + S.telefono, "Pago contra entrega en Sicuani y Cusco", "Envíos a todo el Perú", "10 años acompañando emprendedores"]).map(t => `<span>${t}</span>`).join("")}
  </div>
</div>
<header class="header">
  <div class="container header__inner">
    <a class="logo" href="index.html" aria-label="Rumbo a la Libertad, inicio">Rumbo a la <em>Libertad</em></a>
    <nav class="nav" aria-label="Principal">${links}</nav>
    <div class="header__actions">
      <a class="cart-link" href="carrito.html" aria-label="Carrito">${ICON.bag}<span class="cart-label">Carrito</span><span class="cart-count" data-empty="true">0</span></a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="drawer" aria-label="Abrir menú"><span class="menu-label">Menú</span><span class="menu-btn__icon" aria-hidden="true"></span></button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" aria-hidden="true">
  <nav class="drawer__nav" aria-label="Menú móvil">${drawerLinks}<a href="carrito.html">Mi <em>carrito</em></a></nav>
  <div class="drawer__foot">
    <p class="label">Pedidos</p>
    <a class="btn btn-solid btn-block" href="${waLink()}" target="_blank" rel="noopener">${ICON.wa} WhatsApp ${S.telefono}</a>
    <p class="small">${S.tienda.direccion}, ${S.tienda.ciudad}</p>
  </div>
</div>`;
  }

  function footer() {
    const code = S.codigoDXN || '<span class="pending">código por confirmar</span>';
    return `
<footer class="footer">
  <div class="container">
    <div class="footer__top">
      <div><span class="label">Visítanos</span><p>${S.tienda.direccion}<br>${S.tienda.ciudad}</p></div>
      <div><span class="label">Llámanos</span><p><a href="tel:+51${S.telefono.replace(/\s/g, "")}">+51 ${S.telefono}</a></p></div>
      <div><span class="label">Escríbenos</span><p><a href="mailto:${S.correo}">${S.correo}</a></p></div>
      <div><span class="label">Horario</span><p>${S.tienda.horario}</p></div>
    </div>
    <div class="footer__mid">
      <div class="footer__brand">
        <h2>Rumbo a la <em>Libertad.</em></h2>
        <p>La marca de ${S.lider}: bienestar natural con productos DXN y acompañamiento para emprender.</p>
      </div>
      <div><span class="label">Tienda</span><ul><li><a href="tienda.html">Todos los productos</a></li><li><a href="tienda.html?cat=cafes">Cafés</a></li><li><a href="tienda.html?cat=suplementos">Suplementos</a></li><li><a href="carrito.html">Carrito</a></li></ul></div>
      <div><span class="label">Marca</span><ul><li><a href="nosotros.html">Hernán y su equipo</a></li><li><a href="emprende.html">Emprende</a></li><li><a href="contacto.html">Tienda Sicuani</a></li><li><a href="${S.redes.facebook}" target="_blank" rel="noopener">Facebook</a></li></ul></div>
      <div><span class="label">Legal</span><ul><li><a href="legal.html#privacidad">Privacidad</a></li><li><a href="legal.html#terminos">Términos</a></li><li><a href="legal.html#devoluciones">Cambios y devoluciones</a></li><li><a href="libro-reclamaciones.html">Libro de Reclamaciones</a></li></ul></div>
    </div>
    <div class="footer__legal">
      <a class="reclamaciones" href="libro-reclamaciones.html">${ICON.book} Libro de Reclamaciones</a>
      <p><strong>${S.lider}</strong> · Distribuidor independiente DXN · Código ${code}.</p>
      <p>Este sitio web es registrado y/u operado por un Distribuidor Independiente de DXN. DXN no respalda la información de este sitio ni asume responsabilidad civil y/o penal derivada de él. La información sobre los productos DXN y/o DXN no pretende diagnosticar, tratar, curar ni prevenir ninguna enfermedad, ni reemplazar el consejo o tratamiento médico. Se presenta solo con fines informativos y no sustituye la consulta ni el examen de un médico. Sitio oficial de DXN: <a href="https://www.dxn2u.com" target="_blank" rel="noopener">www.dxn2u.com</a>.</p>
      <p lang="en"><em>This website is registered and/or operated by an Independent Distributor of DXN or a group of DXN's Independent Distributors. DXN does not endorse any information on this site nor does DXN assume any civil and/or criminal liabilities arising out of this website. The information relating to DXN Products and/or DXN itself on this site are not intended to diagnose, treat, cure, or prevent any disease or replace medical advice or treatment. The information presented on this website is for informational purposes only, and is not intended as a medical advice or a substitute for a physician's consultation and/or examination. For DXN's official website, please visit www.dxn2u.com.</em></p>
      <div class="footer__bottom"><span>© ${new Date().getFullYear()} Rumbo a la Libertad · ${S.lider}</span><span>Sicuani · Cusco · Perú</span></div>
    </div>
  </div>
</footer>
<a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${ICON.wa}<span>WhatsApp</span></a>
<div class="modal" id="eworld-modal" role="dialog" aria-modal="true" aria-labelledby="eworld-title">
  <div class="modal__box">
    <button class="modal__close" type="button" data-close aria-label="Cerrar">×</button>
    <p class="eyebrow">Compra online · DXN eWorld</p>
    <h2 id="eworld-title" class="h3" style="font-size:30px">Antes de comprar, <em>regístrate como miembro.</em></h2>
    ${eworldInfo()}
  </div>
</div>`;
  }

  function eworldInfo() {
    const code = S.codigoDXN;
    return `
    <div class="alert" style="margin-top:20px"><strong>Necesitas registrarte como miembro DXN antes de realizar la compra.</strong> El registro es gratuito y no te obliga a vender. Usa el código de Hernán como patrocinador.</div>
    <div class="code-box"><span class="label">Código de Hernán</span><b>${code || "Por confirmar"}</b>${code ? '<button class="copy" type="button" data-copy="' + code + '">Copiar</button>' : ""}</div>
    <ol class="steps">
      <li><span><strong>Regístrate</strong> en DXN eWorld con el código de Hernán.</span></li>
      <li><span><strong>Inicia sesión</strong>, elige tus productos y paga por <strong>transferencia bancaria</strong>.</span></li>
      <li><span><strong>DXN te envía</strong> el pedido a domicilio en Perú.</span></li>
    </ol>
    <div class="btn-row" style="margin-top:0">
      <a class="btn btn-solid" href="${S.eworld.registro(code)}" target="_blank" rel="noopener">Registrarme con Hernán</a>
      <a class="btn" href="${S.eworld.login}" target="_blank" rel="noopener">Ya soy miembro</a>
    </div>
    <p class="small" style="margin-top:18px">eWorld es la plataforma oficial de DXN. Los precios, el pago y el envío los gestiona DXN.</p>`;
  }
  window.eworldInfo = eworldInfo;

  /* ---------- Tarjeta de producto ---------- */
  /* Foto del producto, o tarjeta con su nombre si no hay foto oficial */
  function prodImg(p, attrs) {
    if (p.foto === false) {
      return `<div class="ptile" role="img" aria-label="${esc(p.nombre)}"><span class="ptile__brand">DXN</span><span class="ptile__name">${esc(p.nombre)}</span><span class="ptile__sub">${esc(p.sub || "")}</span></div>`;
    }
    return `<img src="${p.img}" alt="${esc(p.nombre)}" ${attrs || 'loading="lazy" width="689" height="900"'}>`;
  }
  window.prodImg = prodImg;

  function productCard(p) {
    return `
<article class="card reveal">
  <a class="card__media" href="producto.html?p=${p.id}">
    ${p.tag ? `<span class="chip">${esc(p.tag)}</span>` : ""}
    ${prodImg(p)}
  </a>
  <div class="card__body">
    <div class="card__top"><a class="card__name" href="producto.html?p=${p.id}">${esc(p.nombre)}</a><span class="card__price">${money(p.precio)}</span></div>
    <div class="card__sub">${esc(p.sub)}</div>
    <p class="card__desc">${esc(p.desc)}</p>
    <button class="btn" type="button" data-add="${p.id}">Añadir al carrito</button>
  </div>
</article>`;
  }
  window.productCard = productCard;

  /* ---------- Imágenes con respaldo ---------- */
  function photo(key, cls, attrs) {
    const f = window.FOTOS[key];
    return `<img src="${f.src}" data-fallback="${f.fallback}" alt="${esc(f.alt)}" ${attrs || ""} class="${cls || ""}">`;
  }
  window.photo = photo;
  function bindFallbacks(root) {
    $$("img[data-fallback]", root).forEach(img => {
      const swap = () => { if (img.dataset.fallback && img.src !== img.dataset.fallback) { img.src = img.dataset.fallback; img.removeAttribute("data-fallback"); } };
      if (img.complete && img.naturalWidth === 0) swap();
      img.addEventListener("error", swap, { once: true });
    });
  }
  window.bindFallbacks = bindFallbacks;

  /* ---------- Animación de entrada ---------- */
  let io;
  function reveal(root) {
    const els = $$(".reveal:not(.is-in)", root);
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("is-in")); return; }
    io = io || new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    els.forEach(e => io.observe(e));
  }
  window.reveal = reveal;

  /* ---------- Inicio ---------- */
  function init() {
    const h = $("#site-header"); if (h) h.outerHTML = header();
    const f = $("#site-footer"); if (f) f.outerHTML = footer();

    // Menú móvil
    const btn = $(".menu-btn"), drawer = $("#drawer");
    function setTop() { const hd = $(".header"); if (hd) document.documentElement.style.setProperty("--drawer-top", hd.getBoundingClientRect().bottom + "px"); }
    if (btn) btn.addEventListener("click", () => {
      setTop();
      const open = !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", open);
      drawer.setAttribute("aria-hidden", !open);
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 1100 && document.body.classList.contains("menu-open")) btn.click(); });

    // Añadir al carrito (delegado)
    document.addEventListener("click", e => {
      const add = e.target.closest("[data-add]");
      if (add) {
        const qtyInput = $("#qty");
        const qty = add.hasAttribute("data-use-qty") && qtyInput ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : 1;
        Cart.add(add.dataset.add, qty);
        const p = window.PRODUCTOS.find(x => x.id === add.dataset.add);
        toast(`<span>${esc(p ? p.nombre : "Producto")} añadido</span><a href="carrito.html">Ver carrito</a>`);
      }
      const ew = e.target.closest("[data-eworld]");
      if (ew) { e.preventDefault(); openModal(); }
      if (e.target.closest("[data-close]") || e.target.id === "eworld-modal") closeModal();
      const cp = e.target.closest("[data-copy]");
      if (cp) { navigator.clipboard && navigator.clipboard.writeText(cp.dataset.copy).then(() => toast("Código copiado")); }
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); if (document.body.classList.contains("menu-open")) btn.click(); } });

    Cart.badge();
    bindFallbacks();
    reveal();
  }
  let lastFocus;
  function openModal() { const m = $("#eworld-modal"); if (!m) return; lastFocus = document.activeElement; m.classList.add("open"); $(".modal__close", m).focus(); }
  function closeModal() { const m = $("#eworld-modal"); if (m && m.classList.contains("open")) { m.classList.remove("open"); if (lastFocus) lastFocus.focus(); } }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
