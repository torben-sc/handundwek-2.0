/* ==========================================================================
   Komponenten-Bibliothek (Template-Funktionen)
   Jede Funktion = ein Baustein. 1:1-Vorlage für Gutenberg-Patterns /
   Template-Parts (siehe WORDPRESS-NOTES.md).
   Regeln, damit alles mit WordPress-Standardblöcken nachbaubar bleibt:
   - nur Elemente, die Core-Blöcke erzeugen: div/section/article (Gruppe), h1–h6, p, figure>img (Bild),
     ul/ol>li ohne Klassen (Liste), table (Tabelle), details>summary (Details), a.btn (Button)
   - Script-Hooks nur über CSS-Klassen (js-…, filter-…), keine data-Attribute
     (Ausnahme: Inhalte, die in WordPress ohnehin ein Custom-HTML-Block sind, z. B. Buchungsseite)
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

/* ---- Buchung: ein Formular PRO ANGEBOT UND STORE ----
   buchen-<angebot>-<store>.html (WordPress: /buchen/<angebot>-<store>/) lädt das
   RequestHub-Formular genau eines Services (…/buchen?sv=<ID>).
   Buttons "Buchen" für Events/Specials öffnen ein Store-Menü (bookingMenu).
   Keramik bemalen heißt überall "Maltermin buchen" (KERAMIK_LABEL): im Header und auf
   allgemeinen Seiten als Store-Menü (keramikMenu), auf Store-Seiten direkt zum Formular des Stores.
   Stores ohne Service-ID → Kontaktformular mit vorgewähltem Store ("auf Anfrage"). */
const KERAMIK = "keramik-bemalen";
const KERAMIK_LABEL = "Maltermin buchen";
const REQUESTHUB = "https://handundwerk.requesthub.de/buchen";
const bookingPage = (slug, store) => `buchen-${slug}-${store}.html`;
const contactFor = (store) => `kontakt.html?store=${store}`;

// Optionen fürs Store-Menü: [{ label, url, external }]
// direct = true (Specials): Link direkt zu RequestHub statt zu einer Buchungsseite
const bookingOptions = (slug, services = {}, storeSlugs = [], stores = [], { direct = false } = {}) =>
  storeSlugs
    .map((slug2) => stores.find((s) => s.slug === slug2))
    .filter(Boolean)
    .map((s) => {
      const id = services[s.slug];
      if (!id) return { label: `${s.city} (auf Anfrage)`, url: contactFor(s.slug), external: false };
      return direct
        ? { label: s.city, url: `${REQUESTHUB}?sv=${id}`, external: true }
        : { label: s.city, url: bookingPage(slug, s.slug), external: false };
    });
const keramikServices = (stores) => Object.fromEntries(stores.filter((s) => s.bookingServiceId).map((s) => [s.slug, s.bookingServiceId]));
const keramikOptions = (stores) => bookingOptions(KERAMIK, keramikServices(stores), stores.map((s) => s.slug), stores);
const storeBookingUrl = (store) => (store.bookingServiceId ? bookingPage(KERAMIK, store.slug) : contactFor(store.slug));

/* ---- Button ---- */
// className: zusätzliche Klasse, z. B. "card-action" für Buttons über klickbaren Karten
const button = ({ label, url = "#", variant = "primary", size = "", attrs = "", iconLeft = "", className = "" }) =>
  `<a class="btn btn--${variant}${size ? ` btn--${size}` : ""}${className ? " " + className : ""}" href="${esc(url)}"${attrs ? " " + attrs : ""}>${iconLeft}${esc(label)}</a>`;

/* ---- Buchen-Menü: Button "Buchen", der eine Liste der Stores aufklappt ----
   WordPress: Details-Block (Klasse booking-menu …), Zusammenfassung "Buchen",
   darin ein Listen-Block (booking-menu__list) mit einem Link je Store. Ohne Script bedienbar,
   main.js schließt das Menü nur zusätzlich bei Klick daneben / Esc.
   mods: "sm" | "lg" (Größe), "right" (rechtsbündig), "up" (öffnet nach oben, in Kacheln), "block" (volle Breite) */
const bookingMenu = (options, { label = "Buchen", mods = [], className = "" } = {}) => {
  const cls = ["booking-menu", "js-booking-menu", ...mods.map((m) => `booking-menu--${m}`), className].filter(Boolean).join(" ");
  return `<details class="${cls}">
        <summary>${esc(label)}</summary>
        <ul class="booking-menu__list">
          ${options
            .map((o) => `<li><a href="${esc(o.url)}"${o.external ? ` target="_blank" rel="noopener"` : ""}>${esc(o.label)}</a></li>`)
            .join("\n          ")}
        </ul>
      </details>`;
};
// "Maltermin buchen": Store-Menü für Keramik bemalen (Header, Startseite, FAQ, Galerie, Über uns)
const keramikMenu = (stores, opts = {}) => bookingMenu(keramikOptions(stores), { label: KERAMIK_LABEL, ...opts });

/* ---- Section-Wrapper ---- */
const section = ({ id = "", modifier = "", content, label = "" }) =>
  `<section class="section${modifier ? " " + modifier.split(" ").map((m) => "section--" + m).join(" ") : ""}"${id ? ` id="${id}"` : ""}${label ? ` aria-labelledby="${label}"` : ""}>
  <div class="container">
${content}
  </div>
</section>`;

/* Bewusst ohne Eyebrow-Zeile über der Überschrift (weniger Template-Look, DESIGN-NOTES 30) */
const sectionHeader = ({ title, intro = "", id = "", action = "", center = false, level = 2 }) =>
  `<header class="section-header${center ? " section-header--center" : ""}">
    <div class="section-header__text">
      <h${level} class="section-header__title"${id ? ` id="${id}"` : ""}>${title}</h${level}>
      ${intro ? `<p class="section-header__intro">${intro}</p>` : ""}
    </div>
    ${action}
  </header>`;

/* ---- Page-Hero (Unterseiten) ---- */
const pageHero = ({ title, intro = "", crumbs = [] }) =>
  `<section class="page-hero">
  <div class="container">
    ${crumbs.length ? breadcrumb(crumbs) : ""}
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
    ? `<figure${cls ? ` class="${cls}"` : ""}><img src="${store.image}" alt="${esc(store.imageAlt)}" loading="${loading}" width="1024" height="683"></figure>`
    : `<div${cls ? ` class="${cls}"` : ""}>${placeholderImg(`Foto ${store.name} folgt`)}</div>`;

/* ---- Öffnungszeiten ----
   compact: nur geöffnete Tage (Kacheln); table: alle Tage (Store-Seite).
   WordPress: Tabellen-Block mit Klasse "hours js-hours" (+ "hours--table"). Der heutige Tag wird per JS
   anhand der ersten Spalte (Mo, Di … bzw. Montag …) markiert. */
const openingHours = (store, variant = "compact") => {
  const days = variant === "compact" ? store.openingHours.filter((d) => d.slots.length) : store.openingHours;
  return `<figure class="hours js-hours${variant === "table" ? " hours--table" : ""}"><table><tbody>
    ${days
      .map(
        (d) =>
          `<tr><td>${variant === "table" ? d.dayLong : d.day}</td><td>${
            d.slots.length ? d.slots.map(esc).join(variant === "table" ? "<br>" : ", ") : "geschlossen"
          }</td></tr>`
      )
      .join("\n    ")}
  </tbody></table></figure>`;
};

const addressLine = (s) => `${esc(s.address.street)}, ${esc(s.address.zip)} ${esc(s.address.city)}`;

/* ---- Katalog-Kacheln (alle Kacheln der Website): kein Kasten, Bild mit „handgemachter“ Rundung, Text frei darunter ----
   Ganze Kachel klickbar über den Link im Titel; Öffnungszeiten-Dropdown und Links liegen darüber (card-action).
   Die Zeile "Heute …" setzt das Script in die Zusammenfassung (js-today-hours). Filter auf events.html: js-filter-item + filter-<store> + filter-<kategorie>.
   Specials (Beiträge der Kategorie "Specials", Abfrage-Loop) haben keine eigene Seite: Kachel nicht klickbar, Buchen-Menü direkt zu RequestHub.
   WordPress: Gruppe "catalog-card" mit Bild "catalog-card__media", Überschrift, Absätzen, Details-Block. */
const storeCardCatalog = (store, { detailed = false } = {}) =>
  `<article class="catalog-card">
  ${storeImage(store, "catalog-card__media")}
  <h3 class="catalog-card__title"><a href="store-${store.slug}.html">${esc(store.name)}</a></h3>
  <p class="catalog-card__meta">${addressLine(store)}</p>
  ${store.isPlaceholder ? `<p class="catalog-card__meta"><span class="chip chip--placeholder">Inhalte folgen</span></p>` : ""}
  ${detailed ? `<p class="catalog-card__text">${esc(store.shortInfo)}</p>` : ""}
  ${detailed && store.hasKurgaesteSpecial ? `<p class="catalog-card__meta">Mit Kurgäste-Special</p>` : ""}
  <details class="store-card__hours-toggle js-today-hours">
    <summary>Öffnungszeiten</summary>
    ${openingHours(store, "compact")}
  </details>
  <p class="catalog-card__links">
    <a class="card-action" href="store-${store.slug}.html" aria-label="Mehr Infos zu ${esc(store.name)}">Mehr Infos</a>
    <a class="card-action catalog-card__book" href="${storeBookingUrl(store)}" aria-label="Maltermin im ${esc(store.name)} buchen">${KERAMIK_LABEL}</a>
  </p>
</article>`;

// Events: href = Detailseite; stores = alle Stores (für Store-Namen); filter = Filter-Klassen für events.html; teaser = Kurztext zeigen
const eventCardCatalog = (event, { href = `event-${event.slug}.html`, stores = [], filter = false, teaser = false } = {}) => {
  const cities = (event.stores || []).map((slug) => stores.find((s) => s.slug === slug)?.city).filter(Boolean);
  const filters = filter ? ` js-filter-item ${[...event.stores, event.category].map((v) => `filter-${v}`).join(" ")}` : "";
  const meta = [event.price, cities.join(" · ")].filter(Boolean).map(esc).join(" · ");
  return `<article class="catalog-card${filters}">
  <figure class="catalog-card__media"><img src="${event.image}" alt="${esc(event.imageAlt)}" loading="lazy" width="1024" height="683"></figure>
  <h3 class="catalog-card__title"><a href="${href}">${esc(event.title)}</a></h3>
  <p class="catalog-card__meta">${meta}</p>
  ${teaser && event.teaser ? `<p class="catalog-card__text">${esc(event.teaser)}</p>` : ""}
  <div class="catalog-card__links">
    <a class="card-action" href="${href}" aria-label="Mehr Infos zu ${esc(event.title)}">Mehr Infos</a>
    ${bookingMenu(event.bookingOptions, { mods: ["sm", "text", "up"], className: "card-action" })}
  </div>
</article>`;
};

// Specials: keine eigene Seite → Kachel nicht klickbar, nur Buchen-Menü (direkt zu RequestHub)
const specialCardCatalog = (special, stores = []) => {
  const cities = special.stores.map((slug) => stores.find((s) => s.slug === slug)?.city).filter(Boolean).join(", ");
  const meta = [special.label, special.period, cities].filter(Boolean).map(esc).join(" · ");
  return `<article class="catalog-card catalog-card--static">
  <figure class="catalog-card__media"><img src="${special.image}" alt="${esc(special.imageAlt)}" loading="lazy" width="1024" height="683"></figure>
  <h3 class="catalog-card__title">${esc(special.title)}</h3>
  <p class="catalog-card__meta">${meta}</p>
  <p class="catalog-card__text">${esc(special.teaser)}</p>
  <div class="catalog-card__links">
    <span class="catalog-card__price">${esc(special.price)}</span>
    ${bookingMenu(special.bookingOptions, { mods: ["sm", "text", "up"] })}
  </div>
</article>`;
};

/* ---- Specials-Raster mit Leerhinweis ---- */
const specialGrid = (specials, stores, opts = {}) =>
  specials.length
    ? cardGrid(specials.map((sp) => specialCardCatalog(sp, stores)), 3, { ...opts, cls: `card-grid--catalog${opts.cls ? " " + opts.cls : ""}` })
    : `<p class="empty-state">Diesen Monat gibt es keine Specials. Schau bald wieder vorbei oder folg uns auf Instagram, dann verpasst du keins.</p>`;

/* ---- Kartenraster: Gruppe (Raster-Layout) mit Karten als direkten Kindern ---- */
const cardGrid = (cards, cols = 3, { swipe = false, cls = "" } = {}) =>
  `<div class="card-grid card-grid--${cols}${swipe ? " card-grid--swipe" : ""}${cls ? " " + cls : ""}">
    ${cards.join("\n    ")}
  </div>`;

/* ---- Bento-Raster: mehrere Einstiege als unterschiedlich große Kacheln ----
   tiles: [{ size: "large"|"wide"|"small", tone: "image"|"sand"|"blush"|"split", eyebrow, title, text, url, linkLabel, image, imageAlt, imageFit, list[] }] */
const bento = (tiles) =>
  `<div class="bento">
    ${tiles
      .map(
        (t) => `<div class="bento__tile bento__tile--${t.size} bento__tile--${t.tone}">
      ${t.image ? `<figure class="bento__image${t.imageFit === "contain" ? " bento__image--contain" : ""}"><img src="${t.image}" alt="${esc(t.imageAlt || "")}" loading="lazy"></figure>` : ""}
      <div class="bento__content">
        ${t.eyebrow ? `<p class="bento__eyebrow">${esc(t.eyebrow)}</p>` : ""}
        <h3 class="bento__title"><a href="${t.url}">${esc(t.title)}</a></h3>
        ${t.text ? `<p class="bento__text">${esc(t.text)}</p>` : ""}
        ${t.list ? `<ol class="bento__list">${t.list.map((i) => `<li>${esc(i)}</li>`).join("")}</ol>` : ""}
        <p class="bento__more link-arrow" aria-hidden="true">${esc(t.linkLabel)}</p>
      </div>
    </div>`
      )
      .join("\n    ")}
  </div>`;

/* ---- FAQ-Eintrag: Details-Block (aufklappbar ohne Script) ----
   stores: ["alle"] oder Store-Slugs → Filter-Klassen für den Store-Filter */
const faqItem = ({ q, a, stores = ["alle"] }) =>
  `<details class="faq-item js-filter-item ${stores.map((v) => `filter-${v}`).join(" ")}">
  <summary>${esc(q)}</summary>
  <p>${a}</p>
</details>`;

const faqList = (items) => `<div class="faq-list">
    ${items.map(faqItem).join("\n    ")}
  </div>`;

/* ---- Steps (Zähler per CSS) ---- */
const steps = (items, cols = 4, variant = "") =>
  `<div class="steps steps--cols-${cols}${variant ? ` steps--${variant}` : ""}">
    ${items
      .map(
        (s) => `<div class="steps__item">
      ${s.image ? `<figure class="steps__media"><img src="${s.image}" alt="" loading="lazy"></figure>` : ""}
      <h3 class="steps__title">${esc(s.title)}</h3>
      <p class="steps__text">${esc(s.text)}</p>
    </div>`
      )
      .join("\n    ")}
  </div>`;

/* ---- Kennzahlen ---- */
const statList = (items) =>
  `<div class="stat-list">
    ${items.map((i) => `<div class="stat-list__item"><p class="stat-list__value">${esc(i.value)}</p><p class="stat-list__label">${esc(i.label)}</p></div>`).join("\n    ")}
  </div>`;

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
        return `<li class="main-nav__item js-dropdown">
        <button class="main-nav__link${active === "stores" ? " is-current" : ""}" type="button" aria-expanded="false" aria-controls="dropdown-stores">${esc(item.label)} ${icon.chevron}</button>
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

  return `<header class="site-header js-header">
  <div class="container">
  <div class="site-header__bar">
    <a class="site-header__logo" href="index.html" aria-label="Hand und Werk – zur Startseite">
      <img src="assets/images/logo.png" alt="" width="44" height="44">
      <span class="site-header__logo-text">Hand und Werk</span>
    </a>
    <nav class="main-nav" aria-label="Hauptnavigation">
      <ul class="main-nav__list">
      ${navItems}
      </ul>
    </nav>
    <div class="site-header__actions">
      ${button({ label: "Kontakt", url: "kontakt.html", variant: "outline", size: "sm", attrs: active === "kontakt" ? `aria-current="page"` : "" })}
      ${keramikMenu(stores, { mods: ["sm", "right"] })}
      <button class="burger" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Menü öffnen"><span class="burger__bars"></span></button>
    </div>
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
      ${keramikMenu(stores, { mods: ["lg", "block"] })}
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
  <link rel="preload" href="assets/fonts/hanken-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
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
const detailHero = ({ crumbs = [], media, badge = "", title, intro = "", facts = [], actions = "", note = "" }) =>
  `<section class="detail-hero">
  <div class="container">
    ${crumbs.length ? breadcrumb(crumbs) : ""}
    <div class="detail-hero__grid">
      <div class="detail-hero__media">
        ${media}
        ${badge}
      </div>
      <div class="detail-hero__content">
        <h1 class="detail-hero__title">${title}</h1>
        ${intro ? `<p class="detail-hero__intro">${intro}</p>` : ""}
        ${facts.length ? factList(facts, "detail-hero__facts") : ""}
        ${actions ? `<div class="btn-group">${actions}</div>` : ""}
        ${note ? `<p class="detail-hero__note">${note}</p>` : ""}
      </div>
    </div>
  </div>
</section>`;

/* ---- Faktenliste: [{ label, value (HTML erlaubt) }] – WordPress: Tabellen-Block mit Klasse "fact-list" ---- */
const factList = (items, cls = "") =>
  `<figure class="fact-list${cls ? " " + cls : ""}"><table><tbody>
    ${items.map((f) => `<tr><td>${esc(f.label)}</td><td>${f.value}</td></tr>`).join("\n    ")}
  </tbody></table></figure>`;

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

/* ---- Formularfeld (nur noch für Auswahlfelder außerhalb von Contact Form 7, z. B. Buchungsseite) ---- */
let fieldCounter = 0;
const field = ({ label, name, options = [], cls = "" }) => {
  const id = `f-${name}-${++fieldCounter}`;
  return `<div class="field">
    <label class="field__label" for="${id}">${esc(label)}</label>
    <select class="field__input${cls ? " " + cls : ""}" id="${id}" name="${name}">
      ${options.map((o) => `<option value="${esc(o.value)}"${o.selected ? " selected" : ""}>${esc(o.label)}</option>`).join("")}
    </select>
  </div>`;
};

/* ---- Contact Form 7: Markup so, wie CF7 es aus der Formularvorlage erzeugt ----
   (Vorlage zum Einfügen in CF7: wordpress/cf7-kontakt.txt). Damit ist das Styling vorab getestet. */
const cf7Wrap = (name, control) => `<span class="wpcf7-form-control-wrap" data-name="${name}">${control}</span>`;
const cf7Field = ({ label, name, id, type = "text", required = false, full = false, options = [], autocomplete = "" }) => {
  const req = required ? " wpcf7-validates-as-required" : "";
  const aria = `aria-required="${required}" aria-invalid="false"`;
  const ac = autocomplete ? ` autocomplete="${autocomplete}"` : "";
  let control;
  if (type === "select") {
    control = `<select class="wpcf7-form-control wpcf7-select${req} field__input" id="${id}" name="${name}" ${aria}>${options
      .map((o) => `<option value="${esc(o)}">${esc(o)}</option>`)
      .join("")}</select>`;
  } else if (type === "textarea") {
    control = `<textarea class="wpcf7-form-control wpcf7-textarea${req} field__input" id="${id}" name="${name}" cols="40" rows="10" ${aria}></textarea>`;
  } else {
    control = `<input class="wpcf7-form-control wpcf7-${type}${req}${type === "email" ? " wpcf7-validates-as-email" : ""} field__input" id="${id}" type="${type}" name="${name}" value=""${ac} ${aria}>`;
  }
  return `<div class="field${full ? " field--full" : ""}">
      <label class="field__label" for="${id}">${esc(label)}${required ? ` <span class="req">(Pflicht)</span>` : ""}</label>
      ${cf7Wrap(name, control)}
    </div>`;
};
const cf7Acceptance = (name, html) =>
  cf7Wrap(
    name,
    `<span class="wpcf7-form-control wpcf7-acceptance"><span class="wpcf7-list-item"><label><input type="checkbox" name="${name}" value="1" aria-invalid="false"><span class="wpcf7-list-item-label">${html}</span></label></span></span>`
  );
const cf7Submit = (label) =>
  `<input class="wpcf7-form-control wpcf7-submit has-spinner btn btn--primary btn--lg" type="submit" value="${esc(label)}"><span class="wpcf7-spinner"></span>`;

/* ---- Filterleisten (FAQ nach Store, Events nach Art) ----
   Filtert die Elemente mit "js-filter-item filter-<wert>" im nächsten ".js-filter-items" desselben Abschnitts.
   WordPress: die Leiste ist ein kleiner Custom-HTML-Block, die Inhalte bleiben normale Blöcke.
   ?store=<slug> bzw. ?category=<wert> in der URL wählt den Filter vor. */
const filterBar = (values, label) =>
  `<div class="filter js-filter" role="group" aria-label="${esc(label)}">
    ${values.map((v, i) => `<button class="filter__btn" type="button" value="${v.value}" aria-pressed="${i === 0}">${esc(v.label)}</button>`).join("\n    ")}
  </div>`;

const storeFilter = (stores, label = "Nach Store filtern") =>
  filterBar([{ value: "alle", label: "Alle Stores" }, ...stores.map((s) => ({ value: s.slug, label: s.city }))], label);

const filterEmpty = (text) => `<p class="empty-state js-filter-empty">${text}</p>`;

module.exports = {
  KERAMIK,
  REQUESTHUB,
  bookingPage,
  bookingOptions,
  keramikServices,
  keramikOptions,
  KERAMIK_LABEL,
  storeBookingUrl,
  bookingMenu,
  keramikMenu,
  detailHero, factList, infoCard, checkList, ctaBand, notice, field, cf7Field, cf7Acceptance, cf7Submit, storeFilter, filterBar, filterEmpty,
  cardGrid, faqList, statList,
  esc, icon, button, section, sectionHeader, pageHero, breadcrumb, placeholderImg, storeImage,
  openingHours, addressLine, storeCardCatalog, eventCardCatalog, specialCardCatalog, specialGrid, bento, faqItem, steps,
  announcementBar, siteHeader, siteFooter, layout
};
