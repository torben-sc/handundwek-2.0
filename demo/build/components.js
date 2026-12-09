/* ==========================================================================
   Komponenten-Bibliothek (Template-Funktionen)
   Jede Funktion = ein Baustein. 1:1-Vorlage für Gutenberg-Patterns /
   Template-Parts (siehe WORDPRESS-NOTES.md).
   ========================================================================== */

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---- Icons (inline SVG, dekorativ → aria-hidden) ---- */
const icon = {
  chevron: `<svg class="main-nav__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`,
  calendar: `<svg class="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
  pin: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
  mail: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
  phone: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>`,
  clock: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.6v3.6h2.7V22H14v-9.9h2.8l.4-3.6H14z"/></svg>`
};

/* ---- Button ---- */
// className: zusätzliche Klasse, z. B. "card-action" für Buttons über klickbaren Karten
const button = ({ label, url = "#", variant = "primary", size = "", attrs = "", iconLeft = "", className = "" }) =>
  `<a class="btn btn--${variant}${size ? ` btn--${size}` : ""}${className ? " " + className : ""}" href="${esc(url)}"${attrs ? " " + attrs : ""}>${iconLeft}${esc(label)}</a>`;

/* ---- Section-Wrapper ---- */
const section = ({ id = "", modifier = "", content, label = "" }) =>
  `<section class="section${modifier ? " " + modifier.split(" ").map((m) => "section--" + m).join(" ") : ""}"${id ? ` id="${id}"` : ""}${label ? ` aria-labelledby="${label}"` : ""}>
  <div class="container">
${content}
  </div>
</section>`;

const sectionHeader = ({ eyebrow = "", title, intro = "", id = "", action = "", center = false, level = 2 }) =>
  `<header class="section-header${center ? " section-header--center" : ""}">
    <div class="section-header__text">
      ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ""}
      <h${level} class="section-header__title"${id ? ` id="${id}"` : ""}>${title}</h${level}>
      ${intro ? `<p class="section-header__intro">${intro}</p>` : ""}
    </div>
    ${action}
  </header>`;

/* ---- Page-Hero (Unterseiten) ---- */
const pageHero = ({ title, intro = "", crumbs = [], eyebrow = "" }) =>
  `<section class="page-hero">
  <div class="container">
    ${crumbs.length ? breadcrumb(crumbs) : ""}
    ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ""}
    <h1 class="page-hero__title">${title}</h1>
    ${intro ? `<p class="page-hero__intro">${intro}</p>` : ""}
  </div>
</section>`;

const breadcrumb = (crumbs) =>
  `<nav class="breadcrumb" aria-label="Brotkrumen"><ol>
    <li><a href="index.html">Start</a></li>
    ${crumbs
      .map((c, i) =>
        i === crumbs.length - 1
          ? `<li><span aria-current="page">${esc(c.label)}</span></li>`
          : `<li><a href="${c.url}">${esc(c.label)}</a></li>`
      )
      .join("")}
  </ol></nav>`;

/* ---- Platzhalterbild ---- */
const placeholderImg = (label) => `<div class="placeholder-img" role="img" aria-label="Platzhalterbild: ${esc(label)}">${esc(label)}</div>`;

const storeImage = (store, cls = "", loading = "lazy") =>
  store.image
    ? `<img${cls ? ` class="${cls}"` : ""} src="${store.image}" alt="${esc(store.imageAlt)}" loading="${loading}" width="1024" height="683">`
    : placeholderImg(`Foto ${store.name} folgt`);

/* ---- Öffnungszeiten ---- */
// compact: zusammengefasst für Kacheln (nur geöffnete Tage); table: alle Tage für Store-Seite
const openingHours = (store, variant = "compact") => {
  const days = variant === "compact" ? store.openingHours.filter((d) => d.slots.length) : store.openingHours;
  return `<dl class="hours${variant === "table" ? " hours--table" : ""}" data-hours>
    ${days
      .map(
        (d) =>
          `<dt data-day="${d.day}">${variant === "table" ? d.dayLong : d.day}</dt><dd>${
            d.slots.length ? d.slots.map(esc).join(variant === "table" ? "<br>" : ", ") : `<span class="hours__closed">geschlossen</span>`
          }</dd>`
      )
      .join("\n    ")}
  </dl>`;
};

const addressLine = (s) => `${esc(s.address.street)}, ${esc(s.address.zip)} ${esc(s.address.city)}`;

/* ---- Store Card ---- */
const storeCard = (store) =>
  `<article class="store-card">
  <div class="store-card__media">
    ${storeImage(store)}
    ${store.isPlaceholder ? `<span class="store-card__badge chip chip--placeholder">Inhalte folgen</span>` : ""}
    ${store.hasKurgaesteSpecial ? `<span class="store-card__badge chip chip--accent">Kurgäste-Special</span>` : ""}
  </div>
  <div class="store-card__body">
    <h3 class="store-card__title"><a class="store-card__link" href="store-${store.slug}.html">${esc(store.name)}</a></h3>
    <address class="store-card__address">${addressLine(store)}</address>
    <p class="store-card__info">${esc(store.shortInfo)}</p>
    <div class="store-card__hours">
      <p class="store-card__hours-title">Öffnungszeiten</p>
      ${openingHours(store, "compact")}
    </div>
    <div class="store-card__actions">
      <span class="store-card__cta link-arrow" aria-hidden="true">Zum Store</span>
      ${button({ label: "Buchen", url: `buchen.html?store=${store.slug}`, variant: "primary", size: "sm", className: "card-action", attrs: `aria-label="${esc(store.name)} buchen"` })}
    </div>
  </div>
</article>`;

/* ---- Event Card ---- */
const eventCard = (event, stores = []) => {
  const storeNames = event.stores.map((slug) => stores.find((s) => s.slug === slug)?.city).filter(Boolean);
  return `<article class="event-card" data-stores="${event.stores.join(" ")}" data-category="${event.category}">
  <div class="event-card__media">
    <img src="${event.image}" alt="${esc(event.imageAlt)}" loading="lazy" width="1024" height="683">
    <ul class="event-card__tags chip-list"><li class="chip ${event.category === "special" ? "chip--accent" : "chip--sand"}">${esc(event.categoryLabel)}</li></ul>
  </div>
  <div class="event-card__body">
    <h3 class="event-card__title"><a class="event-card__link" href="event-${event.slug}.html">${esc(event.title)}</a></h3>
    <p class="event-card__text">${esc(event.teaser)}</p>
    <ul class="chip-list" aria-label="Stores">${storeNames.map((n) => `<li class="chip">${esc(n)}</li>`).join("")}</ul>
    <div class="event-card__footer">
      <span class="event-card__price">${esc(event.price)}</span>
      ${button({ label: "Buchen", url: `buchen.html?event=${event.slug}`, variant: "primary", size: "sm", className: "card-action", attrs: `aria-label="${esc(event.title)} buchen"` })}
    </div>
  </div>
</article>`;
};

/* ---- Store Card – kompakt (Startseite) ----
   Bild, Name, Adresse, "Heute …" (per JS aus der Liste ermittelt), aufklappbare Zeiten, Mehr Infos + Buchen */
const storeCardCompact = (store) =>
  `<article class="store-card store-card--compact">
  <div class="store-card__media">
    ${storeImage(store)}
    ${store.isPlaceholder ? `<span class="store-card__badge chip chip--placeholder">Inhalte folgen</span>` : ""}
    ${store.hasKurgaesteSpecial ? `<span class="store-card__badge chip chip--accent">Kurgäste-Special</span>` : ""}
  </div>
  <div class="store-card__body">
    <h3 class="store-card__title"><a class="store-card__link" href="store-${store.slug}.html">${esc(store.name)}</a></h3>
    <address class="store-card__address">${addressLine(store)}</address>
    <details class="store-card__hours-toggle">
      <summary>
        <span class="store-card__today" data-today-hours>Öffnungszeiten</span>
        <span class="store-card__more">Alle Zeiten</span>
      </summary>
      ${openingHours(store, "compact")}
    </details>
    <div class="store-card__actions store-card__actions--split">
      ${button({ label: "Mehr Infos", url: `store-${store.slug}.html`, variant: "outline", size: "sm", className: "card-action", attrs: `aria-label="Mehr Infos zu ${esc(store.name)}"` })}
      ${button({ label: "Buchen", url: `buchen.html?store=${store.slug}`, variant: "primary", size: "sm", className: "card-action", attrs: `aria-label="${esc(store.name)} buchen"` })}
    </div>
  </div>
</article>`;

/* ---- Event Card – kompakt (Startseite): Breitbild, Titel, Preis, Button ---- */
const eventCardCompact = (event) => {
  return `<article class="event-card event-card--compact">
  <div class="event-card__media">
    <img src="${event.image}" alt="${esc(event.imageAlt)}" loading="lazy" width="1024" height="683">
    <ul class="event-card__tags chip-list"><li class="chip ${event.category === "special" ? "chip--accent" : "chip--sand"}">${esc(event.categoryLabel)}</li></ul>
  </div>
  <div class="event-card__body">
    <h3 class="event-card__title"><a class="event-card__link" href="event-${event.slug}.html">${esc(event.title)}</a></h3>
    <div class="event-card__footer">
      <span class="event-card__price">${esc(event.price)}</span>
      ${button({ label: "Buchen", url: `buchen.html?event=${event.slug}`, variant: "primary", size: "sm", className: "card-action", attrs: `aria-label="${esc(event.title)} buchen"` })}
    </div>
  </div>
</article>`;
};

/* ---- Bento-Raster: mehrere Einstiege als unterschiedlich große Kacheln ----
   tiles: [{ size: "large"|"wide"|"small", tone: "image"|"sand"|"blush", eyebrow, title, text, url, linkLabel, image, imageAlt, list[] }] */
const bento = (tiles) =>
  `<ul class="bento">
    ${tiles
      .map(
        (t) => `<li class="bento__tile bento__tile--${t.size} bento__tile--${t.tone}">
      ${t.image ? `<img class="bento__image${t.imageFit === "contain" ? " bento__image--contain" : ""}" src="${t.image}" alt="${esc(t.imageAlt || "")}" loading="lazy">` : ""}
      <div class="bento__content">
        ${t.eyebrow ? `<span class="bento__eyebrow">${esc(t.eyebrow)}</span>` : ""}
        <h3 class="bento__title"><a class="bento__link" href="${t.url}">${esc(t.title)}</a></h3>
        ${t.text ? `<p class="bento__text">${esc(t.text)}</p>` : ""}
        ${t.list ? `<ol class="bento__list">${t.list.map((i) => `<li>${esc(i)}</li>`).join("")}</ol>` : ""}
        <span class="bento__more link-arrow" aria-hidden="true">${esc(t.linkLabel)}</span>
      </div>
    </li>`
      )
      .join("\n    ")}
  </ul>`;

/* ---- FAQ Item (Accordion) ---- */
let faqCounter = 0;
const faqItem = ({ q, a, stores = ["alle"] }) => {
  const id = `faq-${++faqCounter}`;
  return `<li class="faq-item" data-stores="${stores.join(" ")}">
  <h3 class="faq-item__question">
    <button class="faq-item__toggle" type="button" aria-expanded="false" aria-controls="${id}">
      <span>${esc(q)}</span><span class="faq-item__icon" aria-hidden="true"></span>
    </button>
  </h3>
  <div class="faq-item__answer" id="${id}" hidden><p>${a}</p></div>
</li>`;
};

/* ---- Galerie-Slider ---- */
const gallerySlider = (images, id = "gallery") =>
  `<div class="gallery-slider" data-slider>
  <ul class="gallery-slider__track" id="${id}-track" tabindex="0" aria-label="Galerie – mit Pfeiltasten blättern">
    ${images
      .map((img, i) => `<li class="gallery-slider__slide"><img src="${img.src}" alt="${esc(img.alt)}" loading="lazy" width="800" height="1000"></li>`)
      .join("\n    ")}
  </ul>
</div>`;

const sliderControls = (id = "gallery") =>
  `<div class="gallery-slider__controls">
    <button class="gallery-slider__btn" type="button" data-slider-prev="${id}-track" aria-label="Vorherige Bilder">${icon.arrowLeft}</button>
    <button class="gallery-slider__btn" type="button" data-slider-next="${id}-track" aria-label="Nächste Bilder">${icon.arrowRight}</button>
  </div>`;

/* ---- Steps ---- */
const steps = (items, cols = 4, variant = "") =>
  `<ol class="steps${variant ? ` steps--${variant}` : ""}" style="--steps:${cols}">
    ${items
      .map(
        (s) => `<li class="steps__item">
      ${s.image ? `<img class="steps__media" src="${s.image}" alt="" loading="lazy">` : ""}
      <h3 class="steps__title">${esc(s.title)}</h3>
      <p class="steps__text">${esc(s.text)}</p>
    </li>`
      )
      .join("\n    ")}
  </ol>`;

/* ---- Announcement Bar ---- */
const announcementBar = (a) =>
  `<div class="announcement-bar" role="region" aria-label="Hinweis">
  <div class="container announcement-bar__inner">
    <p class="announcement-bar__text"><span class="announcement-bar__long">${esc(a.text)}</span>${a.textShort ? `<span class="announcement-bar__short">${esc(a.textShort)}</span>` : ""}</p>
    ${a.linkUrl ? `<a class="announcement-bar__link" href="${a.linkUrl}">${esc(a.linkText)} →</a>` : ""}
  </div>
</div>`;

/* ---- Header ---- */
const siteHeader = (site, stores, active) => {
  const storeDropdown = `<div class="dropdown" id="dropdown-stores">
          <ul class="dropdown__list">
            ${stores
              .map(
                (s) => `<li><a class="dropdown__link" href="store-${s.slug}.html">
              ${s.image ? `<img class="dropdown__thumb" src="${s.image}" alt="" width="56" height="56">` : `<span class="dropdown__thumb" aria-hidden="true"></span>`}
              <span><span class="dropdown__name">${esc(s.city)}</span><span class="dropdown__meta">${esc(s.address.street)}</span></span>
            </a></li>`
              )
              .join("\n            ")}
          </ul>
          <div class="dropdown__footer"><a class="link-arrow" href="stores.html">Alle Stores im Überblick</a></div>
        </div>`;

  const navItems = site.mainNav
    .map((item) => {
      const current = active === item.key ? ` aria-current="page"` : "";
      if (item.dropdown === "stores") {
        return `<li class="main-nav__item" data-dropdown>
        <button class="main-nav__link" type="button" aria-expanded="false" aria-controls="dropdown-stores"${active === "stores" ? ` data-active="true"` : ""}>${esc(item.label)} ${icon.chevron}</button>
        ${storeDropdown}
      </li>`;
      }
      return `<li class="main-nav__item"><a class="main-nav__link" href="${item.url}"${current}>${esc(item.label)}</a></li>`;
    })
    .join("\n      ");

  const mobileItems = site.mainNav
    .map((item) =>
      item.dropdown === "stores"
        ? `<li>
        <a class="mobile-menu__link" href="stores.html">Stores</a>
        <ul class="mobile-menu__sub">
          ${stores.map((s) => `<li><a href="store-${s.slug}.html">${esc(s.name)}</a></li>`).join("\n          ")}
        </ul>
      </li>`
        : `<li><a class="mobile-menu__link" href="${item.url}">${esc(item.label)}</a></li>`
    )
    .join("\n      ");

  return `<header class="site-header" data-header>
  <div class="container site-header__inner">
    <a class="site-header__logo" href="index.html" aria-label="Hand und Werk – zur Startseite">
      <img src="assets/images/logo.png" alt="" width="56" height="56">
      <span class="site-header__logo-text">Hand und Werk</span>
    </a>
    <nav class="main-nav" aria-label="Hauptnavigation">
      <ul class="main-nav__list">
      ${navItems}
      </ul>
    </nav>
    <div class="site-header__actions">
      ${button({ label: "Kontakt", url: "kontakt.html", variant: "outline-light", size: "sm", attrs: active === "kontakt" ? `aria-current="page"` : "" })}
      ${button({ label: "Buchen", url: "buchen.html", variant: "accent", size: "sm", attrs: active === "buchen" ? `aria-current="page"` : "" })}
      <button class="burger" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Menü öffnen"><span class="burger__bars"></span></button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" hidden>
    <nav aria-label="Mobile Navigation">
      <ul class="mobile-menu__list">
      ${mobileItems}
      </ul>
    </nav>
    <div class="mobile-menu__actions">
      ${button({ label: "Buchen", url: "buchen.html", variant: "primary", size: "lg" })}
      ${button({ label: "Kontakt", url: "kontakt.html", variant: "outline", size: "lg" })}
    </div>
</div>`;
};

/* ---- Footer ---- */
const siteFooter = (site, stores) =>
  `<footer class="site-footer">
  <div class="container">
    <!-- Bewusst schlank: nur was weder im Header noch auf der Startseite steht -->
    <div class="site-footer__grid">
      <div class="site-footer__brand">
        <img src="assets/images/logo.png" alt="Hand und Werk" width="72" height="72" loading="lazy">
        <h2 class="site-footer__title">Über uns</h2>
        <p class="site-footer__about">${esc(site.aboutShort)}</p>
        <a class="link-arrow" href="ueber-uns.html">Mehr über uns</a>
      </div>
      <div class="site-footer__contact">
        <a href="mailto:${site.email}">${esc(site.email)}</a>
        <ul class="social" aria-label="Social Media">
          ${site.social
            .map((s) => `<li><a class="social__link" href="${s.url}" aria-label="${esc(s.label)}" rel="noopener" target="_blank">${icon[s.network]}</a></li>`)
            .join("\n          ")}
        </ul>
      </div>
    </div>
    <div class="site-footer__bottom">
      <p>© ${new Date().getFullYear()} Hand und Werk</p>
      <ul class="site-footer__legal">
        <li><a href="impressum.html">Impressum</a></li>
        <li><a href="datenschutz.html">Datenschutz</a></li>
      </ul>
    </div>
  </div>
</footer>`;

/* ---- Layout (Seitengerüst) ---- */
// Versionsnummer pro Build, damit Browser keine veraltete CSS/JS-Datei aus dem Cache nehmen
const BUILD = Date.now().toString(36);
const layout = ({ site, stores, title, description = "", active = "", body, bodyClass = "" }) =>
  `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${esc(title)} – Hand und Werk</title>
  <meta name="description" content="${esc(description || site.tagline)}">
  <link rel="icon" href="assets/images/logo.png">
  <link rel="preload" href="assets/fonts/karla.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/tokens.css?v=${BUILD}">
  <link rel="stylesheet" href="css/base.css?v=${BUILD}">
  <link rel="stylesheet" href="css/components.css?v=${BUILD}">
  <link rel="stylesheet" href="css/pages.css?v=${BUILD}">
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ""}>
<!-- Generiert aus build/ – nicht direkt bearbeiten, sondern "node build/build.js" ausführen -->
<a class="skip-link" href="#main">Zum Inhalt springen</a>
${announcementBar(site.announcement)}
${siteHeader(site, stores, active)}
<main id="main">
${body}
</main>
${siteFooter(site, stores)}
<script src="js/main.js?v=${BUILD}" defer></script>
</body>
</html>
`;


/* ==========================================================================
   Bausteine für Unterseiten
   ========================================================================== */

/* ---- Detail-Hero (Store- und Eventseiten) ---- */
const detailHero = ({ crumbs = [], media, badge = "", eyebrow = "", title, intro = "", facts = [], actions = "" }) =>
  `<section class="detail-hero">
  <div class="container">
    ${crumbs.length ? breadcrumb(crumbs) : ""}
    <div class="detail-hero__grid">
      <div class="detail-hero__media">
        ${media}
        ${badge ? `<span class="detail-hero__badge">${badge}</span>` : ""}
      </div>
      <div class="detail-hero__content">
        ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ""}
        <h1 class="detail-hero__title">${title}</h1>
        ${intro ? `<p class="detail-hero__intro">${intro}</p>` : ""}
        ${facts.length ? `<div class="detail-hero__facts">${factList(facts)}</div>` : ""}
        ${actions ? `<div class="btn-group">${actions}</div>` : ""}
      </div>
    </div>
  </div>
</section>`;

/* ---- Faktenliste: [{ label, value (HTML erlaubt) }] ---- */
const factList = (items) =>
  `<dl class="fact-list">
    ${items.map((f) => `<div class="fact-list__row"><dt>${esc(f.label)}</dt><dd>${f.value}</dd></div>`).join("\n    ")}
  </dl>`;

/* ---- Info-Karte ---- */
const infoCard = ({ title, iconName = "", content, note = "" }) =>
  `<article class="info-card">
  <h3 class="info-card__title">${iconName ? icon[iconName] : ""}${esc(title)}</h3>
  ${content}
  ${note ? `<p class="info-card__note">${note}</p>` : ""}
</article>`;

/* ---- Häkchenliste ---- */
const checkList = (items) => `<ul class="check-list">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;

/* ---- CTA-Band (Seitenabschluss) ---- */
const ctaBand = ({ title, text = "", actions }) =>
  `<div class="cta-band">
  <div>
    <h2 class="cta-band__title">${esc(title)}</h2>
    ${text ? `<p class="cta-band__text">${text}</p>` : ""}
  </div>
  <div class="btn-group">${actions}</div>
</div>`;

/* ---- Hinweisbox ---- */
const notice = (html, cls = "") => `<p class="notice${cls ? " " + cls : ""}">${html}</p>`;

/* ---- Demo-Hinweis nach "Absenden" (Formulare sind nicht funktional) ---- */
const demoNote = (text = "Danke! Das ist eine Demo – es wurde nichts gesendet.") =>
  `<p class="notice notice--success" data-demo-note hidden tabindex="-1" role="status"><strong>Demo:</strong> ${esc(text)}</p>`;

/* ---- Formularfeld ----
   type: text | email | tel | date | number | select | textarea ; options: [{value,label}] */
let fieldCounter = 0;
const field = ({ label, name, type = "text", required = false, options = [], full = false, placeholder = "", help = "", attrs = "" }) => {
  const id = `f-${name}-${++fieldCounter}`;
  const req = required ? " required" : "";
  const ph = placeholder ? ` placeholder="${esc(placeholder)}"` : "";
  const extra = attrs ? " " + attrs : "";
  let control;
  if (type === "select") {
    control = `<select class="field__input" id="${id}" name="${name}"${req}${extra}>
      ${options.map((o) => `<option value="${esc(o.value)}"${o.selected ? " selected" : ""}${o.disabled ? " disabled" : ""}>${esc(o.label)}</option>`).join("")}
    </select>`;
  } else if (type === "textarea") {
    control = `<textarea class="field__input" id="${id}" name="${name}"${req}${ph}${extra}></textarea>`;
  } else {
    control = `<input class="field__input" id="${id}" name="${name}" type="${type}"${req}${ph}${extra}>`;
  }
  return `<div class="field${full ? " field--full" : ""}">
    <label class="field__label" for="${id}">${esc(label)}${required ? ` <span class="req">(Pflicht)</span>` : ""}</label>
    ${control}
    ${help ? `<span class="field__help">${esc(help)}</span>` : ""}
  </div>`;
};

const privacyCheckbox = () =>
  `<label class="checkbox"><input type="checkbox" name="privacy" required> <span>Ich habe die <a href="datenschutz.html">Datenschutzerklärung</a> gelesen und stimme der Verarbeitung meiner Daten zur Bearbeitung meiner Anfrage zu.</span></label>`;

/* ---- Filterleiste nach Store (FAQ, Events) ---- */
const storeFilter = (stores, target, label = "Nach Store filtern", key = "stores") =>
  `<div class="filter" role="group" aria-label="${esc(label)}" data-filter="${target}" data-filter-key="${key}">
    <button class="filter__btn" type="button" data-filter-value="alle" aria-pressed="true">Alle Stores</button>
    ${stores.map((s) => `<button class="filter__btn" type="button" data-filter-value="${s.slug}" aria-pressed="false">${esc(s.city)}</button>`).join("\n    ")}
  </div>`;

/* ---- Filterleiste mit freien Werten ---- */
const filterBar = (values, target, label, key) =>
  `<div class="filter" role="group" aria-label="${esc(label)}" data-filter="${target}" data-filter-key="${key}">
    ${values.map((v, i) => `<button class="filter__btn" type="button" data-filter-value="${v.value}" aria-pressed="${i === 0}">${esc(v.label)}</button>`).join("\n    ")}
  </div>`;

module.exports = {
  detailHero, factList, infoCard, checkList, ctaBand, notice, demoNote, field, privacyCheckbox, storeFilter, filterBar,
  esc, icon, button, section, sectionHeader, pageHero, breadcrumb, placeholderImg, storeImage,
  openingHours, addressLine, storeCard, storeCardCompact, eventCard, eventCardCompact, bento, faqItem, gallerySlider, sliderControls, steps,
  announcementBar, siteHeader, siteFooter, layout
};
