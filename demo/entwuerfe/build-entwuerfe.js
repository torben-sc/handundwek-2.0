/* Gegenentwürfe der Startseite (Testseiten, nicht Teil des Builds).
   Erzeugt demo/entwurf-a-farbregal.html, entwurf-b-bemalt.html, entwurf-c-galerie.html
   aus denselben Daten wie die echte Startseite.  Aufruf:  node entwuerfe/build-entwuerfe.js  (im Ordner demo) */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const stores = require(path.join(root, "data/stores.json"));
const evRaw = require(path.join(root, "data/events.json"));
const events = Array.isArray(evRaw) ? evRaw : evRaw.events;
const specials = require(path.join(root, "data/specials.json"));
const site = require(path.join(root, "data/site.json"));

const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const storeBy = Object.fromEntries(stores.map((s) => [s.slug, s]));
const storeUrl = (s) => (s.bookingServiceId ? `buchen-keramik-bemalen-${s.slug}.html` : `kontakt.html?store=${s.slug}`);
const openDays = (s) => {
  const days = (s.openingHours || []).filter((d) => d.slots.length);
  if (!days.length) return "Zeiten folgen";
  if (days.some((d) => d.slots.join().includes("["))) return "Zeiten folgen";
  return days.length > 2 ? `${days[0].day}–${days[days.length - 1].day} geöffnet` : days.map((d) => d.day).join(", ") + " geöffnet";
};
const address = (s) => (s.address ? `${s.address.street}, ${s.address.zip} ${s.address.city}` : "");
const eventOptions = (e) =>
  e.stores.map((slug) => {
    const s = storeBy[slug];
    const id = e.bookingServices && e.bookingServices[slug];
    return id ? { label: s.city, url: `buchen-${e.slug}-${slug}.html` } : { label: `${s.city} (auf Anfrage)`, url: `kontakt.html?store=${slug}` };
  });
const specialOptions = (sp) =>
  sp.stores.map((slug) => ({ label: storeBy[slug].city, url: `https://handundwerk.requesthub.de/buchen?sv=${sp.bookingServices[slug]}`, ext: true }));
const keramikOptions = stores.map((s) => ({ label: s.bookingServiceId ? s.city : `${s.city} (auf Anfrage)`, url: storeUrl(s) }));
const menu = (opts, label = "Buchen", cls = "") => `<details class="menu ${cls}">
  <summary>${esc(label)}</summary>
  <ul>${opts.map((o) => `<li><a href="${esc(o.url)}"${o.ext ? ' target="_blank" rel="noopener"' : ""}>${esc(o.label)}</a></li>`).join("")}</ul>
</details>`;
const cities = (e) => e.stores.map((s) => storeBy[s].city).join(" · ");
const nav = site.mainNav.map((n) => `<a href="${n.url}">${esc(n.label)}</a>`).join("");
const vouch = site.vouchers;

const fontFaces = (fams) =>
  fams
    .map(
      ([fam, file]) => `@font-face{font-family:"${fam}";font-weight:100 900;font-display:swap;src:url("entwuerfe/fonts/${file}-latin.woff2") format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212}
@font-face{font-family:"${fam}";font-weight:100 900;font-display:swap;src:url("entwuerfe/fonts/${file}-latin-ext.woff2") format("woff2");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+20A0-20AB,U+20AD-20C4,U+2C60-2C7F,U+A720-A7FF}`
    )
    .join("\n");
const karla = `@font-face{font-family:"Karla";font-weight:200 800;font-display:swap;src:url("assets/fonts/karla.woff2") format("woff2")}`;

/* Gemeinsames Menü-Verhalten: nur eins offen, Klick daneben / Esc schließt */
const menuScript = `<script>
document.addEventListener("click",e=>{document.querySelectorAll("details.menu[open]").forEach(d=>{if(!d.contains(e.target))d.open=false})});
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll("details.menu[open]").forEach(d=>d.open=false)});
</script>`;

const switcher = (cur) => `<nav class="draft-switch" aria-label="Entwürfe">
  <span>Entwurf:</span>
  <a href="entwurf-a-farbregal.html"${cur === "a" ? ' aria-current="page"' : ""}>A Farbregal</a>
  <a href="entwurf-b-bemalt.html"${cur === "b" ? ' aria-current="page"' : ""}>B Bemalt</a>
  <a href="entwurf-c-galerie.html"${cur === "c" ? ' aria-current="page"' : ""}>C Galerie</a>
  <a href="index.html">Aktuell</a>
</nav>`;
const switchCss = `.draft-switch{position:fixed;z-index:100;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:4px;align-items:center;padding:6px 8px;border-radius:999px;background:#1d1d1f;color:#fff;font:500 12px/1 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);white-space:nowrap}
.draft-switch span{padding:0 6px;opacity:.6}.draft-switch a{color:#fff;text-decoration:none;padding:7px 10px;border-radius:999px}.draft-switch a[aria-current]{background:#fff;color:#1d1d1f}
@media (max-width:420px){.draft-switch span{display:none}.draft-switch a{padding:7px 7px}}`;

const page = (id, title, css, body) => `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(title)} – Entwurf – Hand und Werk</title>
<style>
${css}
${switchCss}
</style>
</head>
<body>
${body}
${switcher(id)}
${menuScript}
</body>
</html>
`;

const sp = specials[0];

/* =====================================================================
   A  FARBREGAL – die Seite als Farbregal: Regalböden, Farbtöpfe, Etiketten
   ===================================================================== */
const capColors = ["#7a5aa3", "#d97aa0", "#5fb39c", "#d8a52f"]; // Deckel der Farbtöpfe (aus dem Farbregal-Foto)
const evColor = (e, i) => (e.category === "angebot" ? capColors[(i % 2) * 2] : capColors[1 + (i % 2) * 2]);
const aCss = `${fontFaces([["Bricolage Grotesque", "bricolage-grotesque"]])}
${karla}
:root{--wall:#e3e4e1;--board:#fbfbf9;--ink:#2b1b1e;--muted:#5d5153;--bx:#582A2F;--bx-dark:#3f1d21;--line:#d3cfc9;
--violet:#7a5aa3;--pink:#d97aa0;--mint:#5fb39c;--mustard:#d8a52f;
--display:"Bricolage Grotesque",system-ui,sans-serif;--body:"Karla",system-ui,sans-serif;--wrap:min(1200px,100% - 40px)}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--wall);color:var(--ink);font:400 17px/1.6 var(--body);-webkit-font-smoothing:antialiased}
::selection{background:var(--mustard);color:var(--ink)}
img{display:block;max-width:100%}
a{color:var(--bx)}a:focus-visible,summary:focus-visible{outline:2px solid var(--bx);outline-offset:3px;border-radius:4px}
h1,h2,h3{font-family:var(--display);font-weight:800;letter-spacing:-.02em;line-height:1.02;margin:0;color:var(--ink)}
.wrap{width:var(--wrap);margin-inline:auto}
/* Kopf: Etikettenstreifen */
.top{background:var(--bx);color:#fff;font-size:14px;text-align:center;padding:8px 20px}.top a{color:#fff;font-weight:700}
.head{position:sticky;top:0;z-index:20;background:var(--wall);border-bottom:2px solid var(--board)}
.head .wrap{display:flex;align-items:center;gap:28px;height:68px}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink);font:800 20px/1 var(--display);letter-spacing:-.02em}
.logo img{width:38px;height:38px}
.nav{display:flex;gap:22px;margin-left:auto}.nav a{color:var(--ink);text-decoration:none;font-weight:600;font-size:15px}.nav a:hover{color:var(--bx);text-decoration:underline;text-underline-offset:5px}
.head .menu summary{background:var(--bx);color:#fff;border-radius:8px}
/* Menü */
.menu{position:relative}.menu summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;padding:11px 18px;font:700 15px/1 var(--body);border-radius:8px;white-space:nowrap}
.menu summary::-webkit-details-marker{display:none}.menu summary::after{content:"";width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(-2px) rotate(45deg)}
.menu ul{position:absolute;right:0;top:calc(100% + 6px);z-index:30;min-width:220px;margin:0;padding:6px;list-style:none;background:var(--board);border:1px solid var(--line);border-radius:10px;box-shadow:0 12px 30px rgba(43,27,30,.16)}
.menu--up ul{top:auto;bottom:calc(100% + 6px);left:0;right:auto}
.menu li a{display:block;padding:10px 12px;border-radius:6px;color:var(--ink);text-decoration:none;font-weight:600}.menu li a:hover{background:var(--wall)}
/* Regalboden: weiße Kante mit weichem Schatten darunter */
.board{height:16px;background:var(--board);border-radius:3px;box-shadow:0 10px 14px -8px rgba(43,27,30,.35),inset 0 -3px 0 #e9e7e2}
/* Hero */
.hero{padding:56px 0 0}
.hero h1{font-size:clamp(44px,6.2vw,88px);max-width:12ch;overflow-wrap:break-word;hyphens:manual}
.hero__row{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:48px;align-items:end;margin-bottom:44px}
.hero__text{font-size:19px;max-width:44ch;margin:18px 0 0;color:var(--muted)}
.hero__photo{border-radius:6px;overflow:hidden;aspect-ratio:4/3}.hero__photo img{width:100%;height:100%;object-fit:cover}
.pick{margin:0 0 10px;font:700 15px/1.3 var(--body);color:var(--ink)}
/* Farbtöpfe = Store-Auswahl */
.pots{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;align-items:end}
.pot{position:relative;display:flex;flex-direction:column;align-items:center;text-decoration:none;color:var(--ink);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.pot:hover{transform:translateY(-8px)}
.pot__cap{width:72%;height:26px;border-radius:7px 7px 3px 3px;background:var(--c);box-shadow:inset 0 -5px 0 rgba(0,0,0,.14)}
.pot__jar{width:84%;margin-top:-2px;padding:20px 14px 18px;border-radius:4px 4px 14px 14px;background:linear-gradient(90deg,rgba(255,255,255,.55),rgba(255,255,255,0) 30%),color-mix(in srgb,var(--c) 22%,#fff);text-align:center;min-height:168px;display:flex;flex-direction:column;justify-content:center}
.pot__label{background:#fff;border-radius:3px;padding:12px 8px;box-shadow:0 1px 0 rgba(0,0,0,.06)}
.pot__name{display:block;font:800 clamp(17px,1.9vw,24px)/1 var(--display);letter-spacing:-.02em}
.pot__meta{display:block;margin-top:6px;font-size:13px;color:var(--muted)}
.pot__go{display:block;margin-top:10px;font-size:14px;font-weight:700;color:var(--bx)}
.pot:hover .pot__go{text-decoration:underline;text-underline-offset:4px}
/* Abschnitte */
.sec{padding:88px 0 0}.sec__head{display:flex;align-items:baseline;justify-content:space-between;gap:20px;margin-bottom:28px}
.sec h2{font-size:clamp(34px,4.6vw,60px)}.more{font-weight:700;text-decoration:none;white-space:nowrap}.more::after{content:" →"}.more:hover{text-decoration:underline;text-underline-offset:5px}
/* Store-Etiketten auf dem Regal */
.shelf{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px;margin-bottom:0}
.tag{position:relative;display:flex;flex-direction:column;background:var(--board);border-radius:6px;overflow:hidden}
.tag::before{content:"";height:10px;background:var(--c)}
.tag__img{aspect-ratio:4/3;background:color-mix(in srgb,var(--c) 30%,#fff);display:grid;place-items:center;color:var(--muted);font-size:14px;text-align:center;padding:0}.tag__img img{width:100%;height:100%;object-fit:cover}
.tag__body{padding:16px 16px 18px;display:flex;flex-direction:column;gap:4px;flex:1}
.tag h3{font-size:24px}.tag h3 a{color:inherit;text-decoration:none}.tag h3 a::after{content:"";position:absolute;inset:0}
.tag p{margin:0;font-size:14px;color:var(--muted)}
.tag__foot{margin-top:auto;padding-top:12px;display:flex;justify-content:space-between;gap:10px;font-size:14px;font-weight:700}
.tag__foot a{position:relative;z-index:1}
.chip{display:inline-block;align-self:flex-start;margin-top:6px;padding:3px 9px;border:1.5px dashed var(--muted);border-radius:999px;font-size:12px;font-weight:700;color:var(--muted)}
/* Specials = Preisetikett am Regal */
.special{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:0;background:var(--board);border-radius:6px;overflow:visible}
.special__img{aspect-ratio:16/10;border-radius:6px 0 0 6px;overflow:hidden}.special__img img{width:100%;height:100%;object-fit:cover}
.special__body{padding:32px;display:flex;flex-direction:column;gap:10px;justify-content:center}
.special h3{font-size:clamp(28px,3vw,40px)}
.price{display:inline-block;align-self:flex-start;padding:6px 14px;background:var(--mustard);color:var(--ink);font:800 18px/1.2 var(--display);border-radius:4px;transform:rotate(-2deg)}
.special .menu summary,.btn{background:var(--bx);color:#fff}
.btn{display:inline-block;padding:13px 22px;border-radius:8px;font-weight:700;text-decoration:none}.btn:hover,.menu summary:hover{background:var(--bx-dark)}
.btn--ghost{background:transparent;color:var(--bx);box-shadow:inset 0 0 0 2px var(--bx)}.btn--ghost:hover{background:var(--bx);color:#fff}
/* Events: Etiketten mit Deckelfarbe */
.events{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.events .tag h3{font-size:22px}
.events .tag__foot .menu summary{padding:0;background:none;color:var(--bx);font-size:14px}
.events .tag__foot .menu summary:hover{text-decoration:underline}
/* Ablauf: vier Töpfe in Reihenfolge */
.steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px;counter-reset:s}
.step{background:var(--board);border-radius:6px;padding:0 0 20px;overflow:hidden}
.step img{aspect-ratio:3/2;object-fit:cover;width:100%}
.step h3{font-size:22px;margin:16px 18px 6px;display:flex;gap:10px;align-items:baseline}
.step h3::before{counter-increment:s;content:counter(s);display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--c);color:#fff;font-size:16px;flex:none;transform:translateY(-3px)}
.step p{margin:0 18px;font-size:15px;color:var(--muted)}
/* Gutschein & Co.: drei Etiketten groß */
.trio{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:22px}
.card{position:relative;background:var(--board);border-radius:6px;overflow:hidden;display:flex;flex-direction:column}
.card__img{aspect-ratio:16/10;background:color-mix(in srgb,var(--c) 30%,#fff)}.card__img img{width:100%;height:100%;object-fit:cover}
.card__img--contain img{object-fit:contain;padding:18px}
.card__body{padding:22px;display:flex;flex-direction:column;gap:10px;flex:1}
.card h3{font-size:28px}.card p{margin:0;color:var(--muted)}.card .btn{align-self:flex-start;margin-top:auto}
.foot{margin-top:110px;background:var(--bx);color:#f3e9ea;padding:56px 0 90px}
.foot .wrap{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:40px}.foot h2{color:#fff;font-size:30px;margin-bottom:10px}.foot a{color:#fff}.foot p{margin:0 0 8px}
.foot ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
@media (max-width:1000px){.nav{display:none}.shelf,.events,.steps{grid-template-columns:repeat(2,minmax(0,1fr))}.trio{grid-template-columns:1fr}}
@media (max-width:760px){.hero__row{grid-template-columns:1fr;gap:24px}.special{grid-template-columns:1fr}.special__img{border-radius:6px 6px 0 0}.foot .wrap{grid-template-columns:1fr}}
@media (max-width:599px){body{font-size:16px}.hero{padding-top:32px}.hero__row{margin-bottom:28px}.hero__text{font-size:17px}
.pots{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 14px}.pot__jar{min-height:130px;padding:14px 10px}
.sec{padding-top:60px}.shelf,.events{grid-template-columns:repeat(4,78%);overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;margin-right:-20px;padding-right:20px}
.shelf>*,.events>*{scroll-snap-align:start}.steps{grid-template-columns:1fr}.step{display:grid;grid-template-columns:96px 1fr;padding:0}.step img{height:100%;aspect-ratio:auto}.step h3{margin:14px 14px 4px;font-size:19px}.step p{margin:0 14px 14px;font-size:14px}
.special__body{padding:22px}.head .wrap{gap:12px;height:60px}.logo span{display:none}.hero__photo{display:none}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}`;

const aBody = `<div class="top">${esc(site.announcement.textShort)} <a href="${site.announcement.linkUrl}">${esc(site.announcement.linkText)} →</a></div>
<header class="head"><div class="wrap">
  <a class="logo" href="index.html"><img src="assets/images/logo.png" alt=""><span>Hand und Werk</span></a>
  <nav class="nav" aria-label="Hauptnavigation">${nav}<a href="kontakt.html">Kontakt</a></nav>
  ${menu(keramikOptions, "Maltermin buchen")}
</div></header>
<main>
<section class="hero"><div class="wrap">
  <div class="hero__row">
    <div>
      <h1>Keramik bemalen, ganz ohne Vorkenntnisse.</h1>
      <p class="hero__text">Ein kreatives Wohnzimmer ohne Leistungsdruck: Such dir ein Keramikstück aus und bemal es ganz nach deinen Ideen. Komm spontan vorbei oder buche kostenlos deinen Platz.</p>
    </div>
    <figure class="hero__photo" style="margin:0"><img src="assets/images/studio-bad-sassendorf.jpg" alt="Gäste wählen Farben am großen Farbregal"></figure>
  </div>
  <p class="pick">Wo möchtest du malen? Wähl deinen Store:</p>
  <div class="pots">
    ${stores
      .map(
        (s, i) => `<a class="pot" href="${storeUrl(s)}" style="--c:${capColors[i]}">
      <span class="pot__cap"></span>
      <span class="pot__jar"><span class="pot__label">
        <span class="pot__name">${esc(s.city)}</span>
        <span class="pot__meta">${s.bookingServiceId ? esc(openDays(s)) : "eröffnet bald"}</span>
        <span class="pot__go">${s.bookingServiceId ? "Maltermin buchen" : "Anfragen"}</span>
      </span></span>
    </a>`
      )
      .join("")}
  </div>
  <div class="board" aria-hidden="true"></div>
</div></section>

<section class="sec" aria-labelledby="a-stores"><div class="wrap">
  <div class="sec__head"><h2 id="a-stores">Unsere Stores</h2><a class="more" href="stores.html">Alle Stores</a></div>
  <div class="shelf">
    ${stores
      .map(
        (s, i) => `<article class="tag" style="--c:${capColors[i]}">
      <div class="tag__img">${s.image ? `<img src="${s.image}" alt="${esc(s.imageAlt || "")}" loading="lazy">` : `Foto folgt`}</div>
      <div class="tag__body">
        <h3><a href="store-${s.slug}.html">${esc(s.city)}</a></h3>
        <p>${esc(address(s) || "[Adresse folgt]")}</p>
        <p>${esc(openDays(s))}</p>
        ${s.isPlaceholder ? `<span class="chip">Inhalte folgen</span>` : ""}
        <div class="tag__foot"><a href="${storeUrl(s)}">${s.bookingServiceId ? "Maltermin buchen →" : "Auf Anfrage →"}</a></div>
      </div>
    </article>`
      )
      .join("")}
  </div>
  <div class="board" aria-hidden="true"></div>
</div></section>

${
  sp
    ? `<section class="sec" aria-labelledby="a-specials"><div class="wrap">
  <div class="sec__head"><h2 id="a-specials">Specials des Monats</h2><a class="more" href="specials.html">Alle ansehen</a></div>
  <article class="special">
    <div class="special__img"><img src="${sp.image}" alt="${esc(sp.imageAlt)}" loading="lazy"></div>
    <div class="special__body">
      <p style="margin:0;color:var(--muted);font-size:14px">${esc(sp.label)} · ${esc(sp.period)} · ${sp.stores.map((s) => storeBy[s].city).join(", ")}</p>
      <h3>${esc(sp.title)}</h3>
      <p style="margin:0">${esc(sp.teaser)}</p>
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-top:8px"><span class="price">${esc(sp.price)}</span>${menu(specialOptions(sp), "Buchen", "menu--up")}</div>
    </div>
  </article>
  <div class="board" aria-hidden="true"></div>
</div></section>`
    : ""
}

<section class="sec" aria-labelledby="a-events"><div class="wrap">
  <div class="sec__head"><h2 id="a-events">Events</h2><a class="more" href="events.html">Alle Events</a></div>
  <div class="events">
    ${events
      .slice(0, 4)
      .map(
        (e, i) => `<article class="tag" style="--c:${evColor(e, i)}">
      <div class="tag__img"><img src="${e.image}" alt="${esc(e.imageAlt || "")}" loading="lazy"></div>
      <div class="tag__body">
        <h3><a href="event-${e.slug}.html">${esc(e.title)}</a></h3>
        <p>${esc(e.price)} · ${esc(cities(e))}</p>
        <div class="tag__foot"><a href="event-${e.slug}.html">Mehr Infos</a>${menu(eventOptions(e), "Buchen", "menu--up")}</div>
      </div>
    </article>`
      )
      .join("")}
  </div>
  <div class="board" aria-hidden="true"></div>
</div></section>

<section class="sec" aria-labelledby="a-how"><div class="wrap">
  <div class="sec__head"><h2 id="a-how">So funktioniert’s</h2><a class="more" href="faq.html">FAQ & Ablauf</a></div>
  <div class="steps">
    ${site.process
      .map(
        (p, i) => `<div class="step" style="--c:${capColors[i]}"><img src="${p.image}" alt="${esc(p.imageAlt)}" loading="lazy"><div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div></div>`
      )
      .join("")}
  </div>
  <div class="board" aria-hidden="true"></div>
</div></section>

<section class="sec" aria-label="Gutscheine, Stempelkarte und Galerie"><div class="wrap">
  <div class="trio">
    <article class="card" style="--c:var(--mustard)"><div class="card__img card__img--contain"><img src="assets/images/gutschein.png" alt="Gutschein von Hand und Werk" loading="lazy"></div>
      <div class="card__body"><h3>Verschenke kreative Zeit</h3><p>Den Gutschein kaufst du online und bekommst ihn direkt per E-Mail. Einlösbar in all unseren Stores.</p><a class="btn" href="${vouch.shopUrl}">Gutschein online kaufen</a></div></article>
    <article class="card" style="--c:var(--pink)"><div class="card__img card__img--contain"><img src="assets/images/stempelkarte.png" alt="Stempelkarte von Hand und Werk" loading="lazy"></div>
      <div class="card__body"><h3>10 Stempel = 1 Teil gratis</h3><p>Für jedes Teil gibt es einen Stempel. Mit zehn Stempeln suchst du dir ein Teil bis 10 € aus.</p><a class="btn btn--ghost" href="gutscheine.html#stempelkarte">Mehr zur Stempelkarte</a></div></article>
    <article class="card" style="--c:var(--mint)"><div class="card__img"><img src="assets/images/img_7826.jpeg" alt="Bunte Fliesenwand mit gelbem Waschbecken im Store" loading="lazy"></div>
      <div class="card__body"><h3>Einfach kreativ werden</h3><p>Eindrücke aus unseren Stores: bemalte Tassen, Teller, Schalen.</p><a class="btn btn--ghost" href="galerie.html">Zur Galerie</a></div></article>
  </div>
  <div class="board" aria-hidden="true"></div>
</div></section>
</main>
<footer class="foot"><div class="wrap">
  <div><h2>Hand und Werk</h2><p>${esc(site.aboutShort || "")}</p><p><a href="mailto:${site.email}">${site.email}</a></p></div>
  <div><ul>${site.mainNav.map((n) => `<li><a href="${n.url}">${esc(n.label)}</a></li>`).join("")}</ul></div>
  <div><ul><li><a href="kontakt.html">Kontakt</a></li><li><a href="ueber-uns.html">Über uns</a></li><li><a href="impressum.html">Impressum</a></li><li><a href="datenschutz.html">Datenschutz</a></li></ul></div>
</div></footer>`;

/* =====================================================================
   B  BEMALT – die Seite als bemalte Keramik: Kobaltblau, Pinselstriche, Tupfen
   ===================================================================== */
const brushUnderline = `<svg class="stroke" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true"><path d="M6 28 C 90 10, 170 34, 260 20 S 430 8, 594 22" /></svg>`;
const ring = (n) =>
  `<svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><path d="M33 6 C 50 5, 59 18, 58 33 C 57 49, 45 59, 30 58 C 15 57, 6 45, 7 31 C 8 18, 18 8, 36 7" /></svg><span class="ring__n">${n}</span>`;
const stripes = `<div class="rim" aria-hidden="true"></div>`;
const blobs = ["#e9a3b8", "#8fc28a", "#f2c14e", "#9db7f0"];
const bCss = `${fontFaces([["Shantell Sans", "shantell-sans"]])}
${karla}
:root{--bisque:#fdfdfb;--cobalt:#1f3d99;--cobalt-deep:#132a73;--ink:#16224f;--muted:#4b5478;--rose:#e9a3b8;--leaf:#5f9e57;--sun:#f2c14e;--red:#c23b0c;--line:#dfe2ee;
--display:"Shantell Sans",system-ui,sans-serif;--body:"Karla",system-ui,sans-serif;--wrap:min(1180px,100% - 40px)}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bisque);color:var(--ink);font:400 17px/1.6 var(--body);-webkit-font-smoothing:antialiased}
::selection{background:var(--sun);color:var(--ink)}
img{display:block;max-width:100%}a{color:var(--cobalt)}a:focus-visible,summary:focus-visible{outline:3px solid var(--sun);outline-offset:3px;border-radius:6px}
h1,h2,h3{font-family:var(--display);font-weight:700;line-height:1.05;margin:0;letter-spacing:-.01em}
.wrap{width:var(--wrap);margin-inline:auto}
.top{background:var(--sun);color:var(--ink);font-size:14px;text-align:center;padding:8px 20px}.top a{color:var(--ink);font-weight:700}
.head{position:sticky;top:0;z-index:20;background:var(--cobalt);color:#fff}
.head .wrap{display:flex;align-items:center;gap:28px;height:68px}
.logo{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font:700 21px/1 var(--display)}
.logo img{width:40px;height:40px;border-radius:50%;background:#fff}
.nav{display:flex;gap:22px;margin-left:auto}.nav a{color:#fff;text-decoration:none;font-weight:600;font-size:15px}.nav a:hover{text-decoration:underline wavy;text-underline-offset:6px}
/* Menü als aufgemalter Tupfen */
.menu{position:relative}.menu summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;padding:12px 20px;font:700 16px/1 var(--display);border-radius:28px 22px 30px 20px / 22px 30px 20px 28px;white-space:nowrap;background:#fff;color:var(--cobalt);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.menu summary:hover{transform:rotate(-2deg) scale(1.03)}
.menu summary::-webkit-details-marker{display:none}.menu summary::after{content:"";width:7px;height:7px;border-right:2.5px solid currentColor;border-bottom:2.5px solid currentColor;transform:translateY(-2px) rotate(45deg)}
.menu ul{position:absolute;right:0;top:calc(100% + 8px);z-index:30;min-width:220px;margin:0;padding:8px;list-style:none;background:#fff;border:2px solid var(--cobalt);border-radius:18px;box-shadow:0 14px 30px rgba(19,42,115,.18)}
.menu--up ul{top:auto;bottom:calc(100% + 8px);left:0;right:auto}
.menu li a{display:block;padding:10px 12px;border-radius:10px;color:var(--ink);text-decoration:none;font-weight:700}.menu li a:hover{background:#eef2fd}
.menu--solid summary{background:var(--cobalt);color:#fff}
/* Hero: Kobaltfläche wie die blau grundierte Kugel */
.hero{background:var(--cobalt);color:#fff;padding:64px 0 0;overflow:hidden}
.hero .wrap{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:56px;align-items:center}
.hero h1{font-size:clamp(42px,5.6vw,84px);color:#fff}
.hero h1 .u{position:relative;display:inline-block;white-space:nowrap}
.stroke{position:absolute;left:-2%;bottom:-.18em;width:104%;height:.42em;overflow:visible}
.stroke path{fill:none;stroke:var(--sun);stroke-width:9;stroke-linecap:round;stroke-dasharray:640;stroke-dashoffset:640;animation:draw 1.1s .35s cubic-bezier(.3,.7,.2,1) forwards}
@keyframes draw{to{stroke-dashoffset:0}}
.hero p{font-size:19px;max-width:42ch;margin:26px 0 30px;color:#e4e9fb}
.hero__actions{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.hero__actions a{color:#fff;font-weight:700}
.hero__art{position:relative;align-self:end}
.hero__art img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:46% 54% 0 0 / 28% 30% 0 0}
.dot{position:absolute;border-radius:50%;}
.hero__art .dot--1{width:92px;height:92px;background:var(--rose);left:-30px;top:18%}
.hero__art .dot--2{width:46px;height:46px;background:var(--sun);right:8%;top:-14px}
.hero__art .dot--3{width:28px;height:28px;background:#fff;left:22%;top:-8px}
/* Rand wie die rot-weiß gestreifte Schale */
.rim{height:22px;background:repeating-linear-gradient(90deg,var(--red) 0 26px,#fff 26px 40px);-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 22' preserveAspectRatio='none'%3E%3Cpath d='M0 4 Q 25 0 50 3 T 100 2 V 19 Q 75 22 50 18 T 0 20 Z'/%3E%3C/svg%3E") center/100% 100%;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 22' preserveAspectRatio='none'%3E%3Cpath d='M0 4 Q 25 0 50 3 T 100 2 V 19 Q 75 22 50 18 T 0 20 Z'/%3E%3C/svg%3E") center/100% 100%}
/* Abschnitte */
.sec{padding:84px 0}.sec__head{display:flex;align-items:baseline;justify-content:space-between;gap:20px;margin-bottom:34px}
.sec h2{font-size:clamp(34px,4.4vw,58px);color:var(--cobalt)}
.more{font-weight:700;text-decoration:none;white-space:nowrap;color:var(--cobalt)}.more::after{content:" →"}.more:hover{text-decoration:underline wavy;text-underline-offset:6px}
/* Stores: Teller mit Tupfen */
.plates{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}
.plate{position:relative;text-align:center}
.plate__img{position:relative;aspect-ratio:1;border-radius:50%;overflow:hidden;background:var(--c);box-shadow:0 0 0 10px #fff,0 0 0 12px var(--line);margin:12px 12px 22px}
.plate__img img{width:100%;height:100%;object-fit:cover}
.plate__img span{position:absolute;inset:0;display:grid;place-items:center;font:700 16px/1.2 var(--display);color:var(--ink);padding:20%}
.plate h3{font-size:26px;color:var(--ink)}.plate h3 a{color:inherit;text-decoration:none}.plate h3 a::after{content:"";position:absolute;inset:0}
.plate p{margin:4px 0 0;font-size:14px;color:var(--muted)}
.plate .go{position:relative;z-index:1;display:inline-block;margin-top:10px;font-weight:700}
.plate:hover .plate__img img{transform:scale(1.05)}.plate__img img{transition:transform .6s cubic-bezier(.2,.8,.2,1)}
/* Special: große Fläche in Rosa */
.special{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;background:var(--rose);border-radius:40px 34px 44px 30px;padding:38px}
.special img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:28px 36px 24px 32px}
.special h3{font-size:clamp(30px,3.4vw,46px);color:var(--ink)}
.special p{margin:10px 0 0}.special__meta{font-weight:700}
.special__row{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-top:22px}
.special__price{font:700 22px/1 var(--display)}
.special .menu ul{left:auto;right:0}
/* Events: Bild mit aufgemaltem Farbfleck dahinter */
.events{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:30px}
.ev{position:relative}
.ev__img{position:relative;margin:0 0 16px}
.ev__img::before{content:"";position:absolute;inset:8% -6% -6% 8%;background:var(--c);border-radius:42% 58% 48% 52% / 50% 40% 60% 50%;z-index:0}
.ev__img img{position:relative;z-index:1;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:22px 28px 20px 26px}
.ev h3{font-size:24px;color:var(--ink)}.ev h3 a{color:inherit;text-decoration:none}.ev h3 a::after{content:"";position:absolute;inset:0;z-index:2}
.ev p{margin:4px 0 0;font-size:14px;color:var(--muted)}
.ev__links{position:relative;z-index:3;display:flex;gap:18px;align-items:center;margin-top:12px;font-weight:700;font-size:15px}
.ev__links .menu summary{padding:0;background:none;color:var(--cobalt);font-size:15px;font-family:var(--body);border-radius:0}.ev__links .menu summary:hover{transform:none;text-decoration:underline wavy;text-underline-offset:5px}
/* Ablauf: handgemalte Ringe */
.how{background:#eef2fd}
.steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:30px;margin:0;padding:0;list-style:none}
.step{position:relative}
.step__num{position:relative;width:64px;height:64px;margin-bottom:14px}
.ring{position:absolute;inset:0;overflow:visible}.ring path{fill:none;stroke:var(--cobalt);stroke-width:4;stroke-linecap:round}
.ring__n{position:absolute;inset:0;display:grid;place-items:center;font:700 28px/1 var(--display);color:var(--cobalt)}
.step h3{font-size:24px;color:var(--ink);margin-bottom:6px}.step p{margin:0;font-size:15px;color:var(--muted)}
/* Gutschein & Co. */
.trio{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:30px}
.card{border-radius:34px 28px 38px 26px;padding:30px;background:var(--c);display:flex;flex-direction:column;gap:12px;color:var(--ink)}
.card img{width:100%;aspect-ratio:16/10;object-fit:contain}.card img.cover{object-fit:cover;border-radius:22px 28px 20px 26px}
.card h3{font-size:30px}.card p{margin:0}
.btn{display:inline-block;align-self:flex-start;margin-top:auto;padding:12px 20px;border-radius:28px 22px 30px 20px / 22px 30px 20px 28px;background:var(--cobalt);color:#fff;font:700 16px/1 var(--display);text-decoration:none;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.btn:hover{transform:rotate(-2deg) scale(1.03)}.btn--line{background:#fff;color:var(--cobalt)}
.foot{background:var(--cobalt-deep);color:#dfe5fa;padding:60px 0 90px}
.foot .wrap{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:40px}.foot h2{color:#fff;font-size:32px;margin-bottom:10px}.foot a{color:#fff}.foot p{margin:0 0 8px}
.foot ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
@media (max-width:1000px){.nav{display:none}.plates,.events,.steps{grid-template-columns:repeat(2,minmax(0,1fr))}.trio{grid-template-columns:1fr}}
@media (max-width:760px){.hero .wrap{grid-template-columns:1fr;gap:30px}.hero__art{max-width:420px;margin-inline:auto;width:86%}.special{grid-template-columns:1fr;padding:24px;gap:22px}.foot .wrap{grid-template-columns:1fr}}
@media (max-width:599px){body{font-size:16px}.hero{padding-top:36px}.hero p{font-size:17px;margin:20px 0 24px}.sec{padding:56px 0}
.plates{gap:20px 14px}.plate__img{margin:8px 8px 14px;box-shadow:0 0 0 6px #fff,0 0 0 8px var(--line)}.plate h3{font-size:21px}
.events{grid-template-columns:repeat(4,76%);overflow-x:auto;scroll-snap-type:x mandatory;margin-right:-20px;padding:0 20px 8px 0;gap:22px}.events>*{scroll-snap-align:start}
.steps{grid-template-columns:1fr;gap:20px}.step{display:grid;grid-template-columns:56px 1fr;column-gap:14px}.step__num{width:52px;height:52px;margin:0;grid-row:span 2}.ring__n{font-size:22px}.step h3{font-size:20px;margin:6px 0 2px}
.head .wrap{gap:12px;height:60px}.logo span{display:none}.card{padding:22px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}.stroke path{stroke-dashoffset:0}}`;

const bBody = `<div class="top">${esc(site.announcement.textShort)} <a href="${site.announcement.linkUrl}">${esc(site.announcement.linkText)} →</a></div>
<header class="head"><div class="wrap">
  <a class="logo" href="index.html"><img src="assets/images/logo.png" alt=""><span>Hand und Werk</span></a>
  <nav class="nav" aria-label="Hauptnavigation">${nav}<a href="kontakt.html">Kontakt</a></nav>
  ${menu(keramikOptions, "Maltermin buchen")}
</div></header>
<main>
<section class="hero"><div class="wrap">
  <div>
    <h1>Keramik bemalen, <span class="u">ganz ohne${brushUnderline}</span> Vorkenntnisse.</h1>
    <p>Ein kreatives Wohnzimmer ohne Leistungsdruck: Such dir ein Keramikstück aus und bemal es ganz nach deinen Ideen. Komm spontan vorbei oder buche kostenlos deinen Platz.</p>
    <div class="hero__actions">${menu(keramikOptions, "Maltermin buchen")}<a href="#b-stores">Unsere Stores</a></div>
  </div>
  <div class="hero__art"><span class="dot dot--1"></span><span class="dot dot--2"></span><span class="dot dot--3"></span><img src="assets/images/img_4797.jpeg" alt="Hand bemalt eine blaue Keramikkugel mit Blattranken"></div>
</div></section>
${stripes}
<section class="sec" aria-labelledby="b-stores"><div class="wrap">
  <div class="sec__head"><h2 id="b-stores">Unsere Stores</h2><a class="more" href="stores.html">Alle Stores</a></div>
  <div class="plates">
    ${stores
      .map(
        (s, i) => `<article class="plate" style="--c:${blobs[i]}">
      <div class="plate__img">${s.image ? `<img src="${s.image}" alt="${esc(s.imageAlt || "")}" loading="lazy">` : `<span>Foto folgt</span>`}</div>
      <h3><a href="store-${s.slug}.html">${esc(s.city)}</a></h3>
      <p>${esc(address(s) || "[Adresse folgt]")}</p>
      <p>${esc(openDays(s))}</p>
      <a class="go" href="${storeUrl(s)}">${s.bookingServiceId ? "Maltermin buchen →" : "Auf Anfrage →"}</a>
    </article>`
      )
      .join("")}
  </div>
</div></section>
${
  sp
    ? `<section class="sec" style="padding-top:0" aria-labelledby="b-specials"><div class="wrap">
  <div class="sec__head"><h2 id="b-specials">Specials des Monats</h2><a class="more" href="specials.html">Alle ansehen</a></div>
  <article class="special">
    <img src="${sp.image}" alt="${esc(sp.imageAlt)}" loading="lazy">
    <div>
      <p class="special__meta" style="margin:0 0 8px">${esc(sp.label)} · ${esc(sp.period)} · ${sp.stores.map((s) => storeBy[s].city).join(", ")}</p>
      <h3>${esc(sp.title)}</h3>
      <p>${esc(sp.teaser)}</p>
      <div class="special__row"><span class="special__price">${esc(sp.price)}</span>${menu(specialOptions(sp), "Buchen", "menu--solid menu--up")}</div>
    </div>
  </article>
</div></section>`
    : ""
}
<section class="sec" style="padding-top:0" aria-labelledby="b-events"><div class="wrap">
  <div class="sec__head"><h2 id="b-events">Events</h2><a class="more" href="events.html">Alle Events</a></div>
  <div class="events">
    ${events
      .slice(0, 4)
      .map(
        (e, i) => `<article class="ev" style="--c:${blobs[i]}">
      <div class="ev__img"><img src="${e.image}" alt="${esc(e.imageAlt || "")}" loading="lazy"></div>
      <h3><a href="event-${e.slug}.html">${esc(e.title)}</a></h3>
      <p>${esc(e.price)} · ${esc(cities(e))}</p>
      <div class="ev__links"><a href="event-${e.slug}.html">Mehr Infos</a>${menu(eventOptions(e), "Buchen", "menu--up")}</div>
    </article>`
      )
      .join("")}
  </div>
</div></section>
<section class="sec how" aria-labelledby="b-how"><div class="wrap">
  <div class="sec__head"><h2 id="b-how">So funktioniert’s</h2><a class="more" href="faq.html">FAQ & Ablauf</a></div>
  <ol class="steps">
    ${site.process.map((p, i) => `<li class="step"><div class="step__num">${ring(i + 1)}</div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`).join("")}
  </ol>
</div></section>
${stripes}
<section class="sec" aria-label="Gutscheine, Stempelkarte und Galerie"><div class="wrap">
  <div class="trio">
    <article class="card" style="--c:#fde8a6"><img src="assets/images/gutschein.png" alt="Gutschein von Hand und Werk" loading="lazy"><h3>Verschenke kreative Zeit</h3><p>Den Gutschein kaufst du online und bekommst ihn direkt per E-Mail. Einlösbar in all unseren Stores.</p><a class="btn" href="${vouch.shopUrl}">Gutschein online kaufen</a></article>
    <article class="card" style="--c:#f7d3de"><img src="assets/images/stempelkarte.png" alt="Stempelkarte von Hand und Werk" loading="lazy"><h3>10 Stempel = 1 Teil gratis</h3><p>Für jedes Teil gibt es einen Stempel. Mit zehn Stempeln suchst du dir ein Teil bis 10 € aus.</p><a class="btn btn--line" href="gutscheine.html#stempelkarte">Mehr zur Stempelkarte</a></article>
    <article class="card" style="--c:#d6ead2"><img class="cover" src="assets/images/img_4815.jpeg" alt="Person hält eine rot-weiß bemalte Schale" loading="lazy"><h3>Einfach kreativ werden</h3><p>Eindrücke aus unseren Stores: bemalte Tassen, Teller, Schalen.</p><a class="btn btn--line" href="galerie.html">Zur Galerie</a></article>
  </div>
</div></section>
</main>
<footer class="foot"><div class="wrap">
  <div><h2>Hand und Werk</h2><p>${esc(site.aboutShort || "")}</p><p><a href="mailto:${site.email}">${site.email}</a></p></div>
  <div><ul>${site.mainNav.map((n) => `<li><a href="${n.url}">${esc(n.label)}</a></li>`).join("")}</ul></div>
  <div><ul><li><a href="kontakt.html">Kontakt</a></li><li><a href="ueber-uns.html">Über uns</a></li><li><a href="impressum.html">Impressum</a></li><li><a href="datenschutz.html">Datenschutz</a></li></ul></div>
</div></footer>`;

/* =====================================================================
   C  GALERIE – weiße Wände, große Fotos, Ausstellungsschilder (bestehende Farben)
   ===================================================================== */
const cCss = `${fontFaces([["Hanken Grotesk", "hanken-grotesk"]])}
:root{--wall:#fdfdfc;--ink:#231a1b;--muted:#6c6264;--bx:#582A2F;--bx-dark:#3f1d21;--sand:#E8D9C5;--blush:#F2DCD8;--line:#e7e2df;
--font:"Hanken Grotesk",system-ui,sans-serif;--wrap:min(1320px,100% - 48px)}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--wall);color:var(--ink);font:400 16px/1.6 var(--font);-webkit-font-smoothing:antialiased}
::selection{background:var(--blush)}
img{display:block;max-width:100%}a{color:var(--ink)}a:focus-visible,summary:focus-visible{outline:2px solid var(--bx);outline-offset:4px}
h1,h2,h3{font-weight:600;letter-spacing:-.025em;line-height:1.08;margin:0}
.wrap{width:var(--wrap);margin-inline:auto}
.top{border-bottom:1px solid var(--line);font-size:13px;text-align:center;padding:9px 20px;color:var(--muted)}.top a{color:var(--bx);font-weight:600}
.head .wrap{display:flex;align-items:center;gap:34px;height:76px}
.logo{display:flex;align-items:center;gap:12px;text-decoration:none;font-weight:600;font-size:17px;letter-spacing:-.01em}.logo img{width:34px;height:34px}
.nav{display:flex;gap:26px;margin-left:auto;font-size:14px}.nav a{text-decoration:none;color:var(--muted)}.nav a:hover{color:var(--ink)}
.menu{position:relative}.menu summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;padding:10px 18px;font:600 14px/1 var(--font);border:1px solid var(--ink);border-radius:999px;white-space:nowrap;transition:background .3s,color .3s}
.menu summary:hover,.menu[open] summary{background:var(--ink);color:#fff}
.menu summary::-webkit-details-marker{display:none}.menu summary::after{content:"";width:6px;height:6px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-2px) rotate(45deg)}
.menu ul{position:absolute;right:0;top:calc(100% + 8px);z-index:30;min-width:220px;margin:0;padding:6px;list-style:none;background:#fff;border:1px solid var(--line);box-shadow:0 16px 40px rgba(35,26,27,.12)}
.menu--up ul{top:auto;bottom:calc(100% + 8px);left:0;right:auto}
.menu li a{display:block;padding:10px 12px;text-decoration:none;font-size:15px}.menu li a:hover{background:#f6f3f1}
.burger{display:none}
.burger summary{width:44px;height:44px;padding:0;justify-content:center}
.burger summary::after{display:none}
.burger summary span,.burger summary span::before,.burger summary span::after{display:block;width:18px;height:1.5px;background:currentColor;position:relative;transition:transform .3s}
.burger summary span::before,.burger summary span::after{content:"";position:absolute;left:0}
.burger summary span::before{top:-6px}.burger summary span::after{top:6px}
.burger[open] summary span{background:transparent}.burger[open] summary span::before{top:0;transform:rotate(45deg)}.burger[open] summary span::after{top:0;transform:rotate(-45deg)}
.head{position:relative;z-index:30}.burger.menu{position:static}
.burger nav{position:absolute;left:0;right:0;top:100%;z-index:40;background:#fff;border-block:1px solid var(--line);box-shadow:0 20px 40px rgba(35,26,27,.12)}
.burger ul{position:static;min-width:0;border:0;box-shadow:none;padding:8px 20px 16px}
.burger li a{padding:14px 0;border-bottom:1px solid var(--line);font-size:18px;font-weight:500}.burger li:last-child a{border-bottom:0}.burger li a:hover{background:none;color:var(--bx)}
.menu--text summary{border:0;padding:0;border-radius:0;font-size:14px;color:var(--bx)}.menu--text summary:hover,.menu--text[open] summary{background:none;color:var(--bx-dark);text-decoration:underline;text-underline-offset:4px}
/* Hero: ein großes Bild, darunter das Ausstellungsschild */
.hero{padding:0}
.hero__img{width:100%;height:min(58vh,620px);object-fit:cover}
.label{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;gap:40px;align-items:end;padding:28px 0 0}
.hero h1{font-size:clamp(36px,4.6vw,66px);max-width:16ch}
.label p{margin:0;color:var(--muted);max-width:44ch}
.label .menu summary{background:var(--bx);border-color:var(--bx);color:#fff;padding:14px 22px;font-size:15px}.label .menu summary:hover{background:var(--bx-dark)}
/* Abschnitte */
.sec{padding:120px 0 0}.sec__head{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px;align-items:baseline;padding-bottom:18px;margin-bottom:34px;border-bottom:1px solid var(--ink)}
.sec h2{font-size:clamp(26px,2.6vw,36px)}
.more{font-size:14px;text-decoration:none;color:var(--muted)}.more::after{content:" →"}.more:hover{color:var(--ink)}
/* Werkschilder */
.work{position:relative}
.work__img{overflow:hidden;background:var(--sand);aspect-ratio:var(--r,4/5);margin-bottom:16px}.work__img img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.8,.2,1)}
.work:hover .work__img img{transform:scale(1.025)}
.work__img span{display:grid;place-items:center;height:100%;color:var(--ink);font-size:14px}
.work h3{font-size:20px}.work h3 a{text-decoration:none;color:inherit}.work h3 a::after{content:"";position:absolute;inset:0}
.work dl{display:grid;grid-template-columns:auto 1fr;gap:2px 14px;margin:10px 0 0;font-size:14px}.work dt{color:var(--muted)}.work dd{margin:0}
.work__links{position:relative;z-index:1;display:flex;gap:20px;margin-top:14px;font-size:14px}.work__links a{color:var(--bx);text-decoration:none;font-weight:600}.work__links a:hover{text-decoration:underline;text-underline-offset:4px}
.ph{display:inline-block;margin-top:8px;font-size:12px;color:var(--muted);border:1px dashed var(--muted);padding:2px 8px;border-radius:999px}
/* Stores: versetzte Hängung */
.hang{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px;align-items:start}
.hang>:nth-child(2){margin-top:80px}.hang>:nth-child(3){margin-top:30px}.hang>:nth-child(4){margin-top:110px}
/* Special: ein Werk groß */
.feature{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:56px;align-items:end}
.feature .work__img{--r:16/10;margin:0}
.feature h3{font-size:clamp(28px,2.8vw,40px)}.feature p{color:var(--muted)}
/* Events: Reihe */
.row4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px}
.row4 .work__img{--r:1}
/* Ablauf: Bildfolge mit Nummern */
.series{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;counter-reset:s;margin:0;padding:0;list-style:none}
.series img{width:100%;aspect-ratio:3/4;object-fit:cover;margin-bottom:14px}
.series h3{font-size:18px;display:flex;gap:10px}.series h3::before{counter-increment:s;content:counter(s);color:var(--muted);font-weight:400}
.series p{margin:6px 0 0;font-size:14px;color:var(--muted)}
/* Gutschein & Co.: eigener, abgesetzter Bereich; der Gutschein groß, Stempelkarte und Galerie klein daneben */
.extras{margin-top:120px;padding:64px 0;background:#f8f2ee;border-block:1px solid var(--line)}
.trio{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);grid-template-rows:auto auto;gap:24px}
.trio .work{background:#fff;border:1px solid var(--line);padding:20px}
.trio .work__img{--r:16/10;background:#f6f1ec;margin-bottom:14px}.trio .work__img img.contain{object-fit:contain;padding:18px}
.trio .work h3{font-size:18px}
.trio p{color:var(--muted);margin:6px 0 0;font-size:14px}
.voucher{grid-row:span 2;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:40px;align-items:center;padding:44px;background:var(--bx);color:#fff;border-radius:2px}
.voucher__img{background:var(--blush);aspect-ratio:1;display:grid;place-items:center}.voucher__img img{width:86%;transform:rotate(-4deg);filter:drop-shadow(0 18px 24px rgba(35,26,27,.25))}
.voucher h3{font-size:clamp(32px,3.4vw,50px);color:#fff}
.voucher p{margin:16px 0 0;font-size:17px;color:#f2dcd8;max-width:36ch}
.voucher .btn{margin-top:28px;padding:16px 28px;font-size:16px;background:#fff;color:var(--bx)}.voucher .btn:hover{background:var(--blush)}
.btn{display:inline-block;margin-top:16px;padding:12px 20px;border-radius:999px;background:var(--bx);color:#fff;text-decoration:none;font-weight:600;font-size:14px}.btn:hover{background:var(--bx-dark)}
.foot{margin-top:0;border-top:1px solid var(--ink);padding:40px 0 100px;font-size:14px}
.foot .wrap{display:grid;grid-template-columns:2fr 1fr 1fr;gap:40px}.foot ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}.foot a{color:var(--muted);text-decoration:none}.foot a:hover{color:var(--ink)}
.foot h2{font-size:20px;margin-bottom:8px}.foot p{margin:0 0 6px;color:var(--muted)}
@media (max-width:1000px){.burger{display:block}.head .menu:not(.burger){margin-left:auto}.head .wrap{gap:10px}.nav{display:none}.hang,.row4,.series{grid-template-columns:repeat(2,minmax(0,1fr))}.hang>*{margin-top:0!important}.hang>:nth-child(even){margin-top:60px!important}.trio{grid-template-columns:1fr 1fr}.voucher{grid-column:1/-1;grid-row:auto}}
@media (max-width:760px){.label{grid-template-columns:1fr;gap:18px}.feature{grid-template-columns:1fr;gap:20px}.foot .wrap{grid-template-columns:1fr}.trio{grid-template-columns:1fr}.voucher{grid-template-columns:1fr;padding:28px;gap:24px}.voucher__img{aspect-ratio:16/10}.extras{margin-top:72px;padding:40px 0}}
@media (max-width:599px){:root{--wrap:calc(100% - 40px)}.head .wrap{height:62px;gap:12px}.logo span{display:none}.hero{padding:0}.hero__img{height:44vh}
.sec{padding-top:72px}.hang,.row4{grid-template-columns:repeat(4,72%);overflow-x:auto;scroll-snap-type:x mandatory;margin-right:-20px;padding-right:20px;gap:18px}.hang>:nth-child(n),.row4>*{scroll-snap-align:start;margin-top:0!important}
.series{grid-template-columns:1fr 1fr;gap:20px 14px}.series img{aspect-ratio:1}.label p{font-size:15px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}`;

const ratios = ["4/5", "3/4", "4/5", "3/4"];
const cBody = `<div class="top">${esc(site.announcement.text)} <a href="${site.announcement.linkUrl}">${esc(site.announcement.linkText)} →</a></div>
<header class="head"><div class="wrap">
  <a class="logo" href="index.html"><img src="assets/images/logo.png" alt=""><span>Hand und Werk</span></a>
  <nav class="nav" aria-label="Hauptnavigation">${nav}<a href="kontakt.html">Kontakt</a></nav>
  ${menu(keramikOptions, "Maltermin buchen")}
  <details class="menu burger">
    <summary aria-label="Menü öffnen"><span></span></summary>
    <nav aria-label="Menü"><ul>${site.mainNav.map((n) => `<li><a href="${n.url}">${esc(n.label)}</a></li>`).join("")}<li><a href="kontakt.html">Kontakt</a></li></ul></nav>
  </details>
</div></header>
<main>
<section class="hero">
  <img class="hero__img" src="assets/images/img_4815.jpeg" alt="Person hält eine rot-weiß bemalte Schale">
  <div class="wrap"><div class="label">
    <h1>Keramik bemalen, ganz ohne Vorkenntnisse.</h1>
    <p>Ein kreatives Wohnzimmer ohne Leistungsdruck: Such dir ein Keramikstück aus und bemal es ganz nach deinen Ideen. Komm spontan vorbei oder buche kostenlos deinen Platz.</p>
    ${menu(keramikOptions, "Maltermin buchen")}
  </div></div>
</section>

<section class="sec" aria-labelledby="c-stores"><div class="wrap">
  <div class="sec__head"><h2 id="c-stores">Unsere Stores</h2><a class="more" href="stores.html">Alle Stores</a></div>
  <div class="hang">
    ${stores
      .map(
        (s, i) => `<article class="work" style="--r:${ratios[i]}">
      <div class="work__img">${s.image ? `<img src="${s.image}" alt="${esc(s.imageAlt || "")}" loading="lazy">` : `<span>Foto folgt</span>`}</div>
      <h3><a href="store-${s.slug}.html">Store ${esc(s.city)}</a></h3>
      <dl><dt>Adresse</dt><dd>${esc(address(s) || "[folgt]")}</dd><dt>Geöffnet</dt><dd>${esc(openDays(s).replace(" geöffnet", ""))}</dd></dl>
      ${s.isPlaceholder ? `<span class="ph">Inhalte folgen</span>` : ""}
      <div class="work__links"><a href="${storeUrl(s)}">${s.bookingServiceId ? "Maltermin buchen →" : "Auf Anfrage →"}</a></div>
    </article>`
      )
      .join("")}
  </div>
</div></section>
${
  sp
    ? `<section class="sec" aria-labelledby="c-specials"><div class="wrap">
  <div class="sec__head"><h2 id="c-specials">Specials des Monats</h2><a class="more" href="specials.html">Alle ansehen</a></div>
  <article class="feature work">
    <div class="work__img"><img src="${sp.image}" alt="${esc(sp.imageAlt)}" loading="lazy"></div>
    <div>
      <h3>${esc(sp.title)}</h3>
      <dl><dt>Art</dt><dd>${esc(sp.label)}</dd><dt>Zeitraum</dt><dd>${esc(sp.period)}</dd><dt>Store</dt><dd>${sp.stores.map((s) => storeBy[s].city).join(", ")}</dd><dt>Preis</dt><dd>${esc(sp.price)}</dd></dl>
      <p>${esc(sp.teaser)}</p>
      <div class="work__links">${menu(specialOptions(sp), "Buchen", "menu--up")}</div>
    </div>
  </article>
</div></section>`
    : ""
}
<section class="sec" aria-labelledby="c-events"><div class="wrap">
  <div class="sec__head"><h2 id="c-events">Events</h2><a class="more" href="events.html">Alle Events</a></div>
  <div class="row4">
    ${events
      .slice(0, 4)
      .map(
        (e) => `<article class="work">
      <div class="work__img"><img src="${e.image}" alt="${esc(e.imageAlt || "")}" loading="lazy"></div>
      <h3><a href="event-${e.slug}.html">${esc(e.title)}</a></h3>
      <dl><dt>Preis</dt><dd>${esc(e.price)}</dd><dt>Stores</dt><dd>${esc(cities(e))}</dd></dl>
      <div class="work__links"><a href="event-${e.slug}.html">Mehr Infos</a>${menu(eventOptions(e), "Buchen", "menu--text menu--up")}</div>
    </article>`
      )
      .join("")}
  </div>
</div></section>
<section class="sec" aria-labelledby="c-how"><div class="wrap">
  <div class="sec__head"><h2 id="c-how">So funktioniert’s</h2><a class="more" href="faq.html">FAQ & Ablauf</a></div>
  <ol class="series">
    ${site.process.map((p) => `<li><img src="${p.image}" alt="${esc(p.imageAlt)}" loading="lazy"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`).join("")}
  </ol>
</div></section>
<section class="extras" aria-label="Gutscheine, Stempelkarte und Galerie"><div class="wrap">
  <div class="trio">
    <article class="voucher"><div class="voucher__img"><img src="assets/images/gutschein.png" alt="Gutschein von Hand und Werk" loading="lazy"></div><div><h3>Verschenke kreative Zeit</h3><p>Den Gutschein kaufst du online und bekommst ihn direkt per E-Mail. Einlösbar in all unseren Stores.</p><a class="btn" href="${vouch.shopUrl}">Gutschein online kaufen</a></div></article>
    <article class="work"><div class="work__img"><img class="contain" src="assets/images/stempelkarte.png" alt="Stempelkarte von Hand und Werk" loading="lazy"></div><h3>10 Stempel = 1 Teil gratis</h3><p>Für jedes Teil gibt es einen Stempel. Mit zehn Stempeln suchst du dir ein Teil bis 10 € aus.</p><div class="work__links"><a href="gutscheine.html#stempelkarte">Mehr zur Stempelkarte →</a></div></article>
    <article class="work"><div class="work__img"><img src="assets/images/img_7826.jpeg" alt="Bunte Fliesenwand mit gelbem Waschbecken im Store" loading="lazy"></div><h3>Einfach kreativ werden</h3><p>Eindrücke aus unseren Stores: bemalte Tassen, Teller, Schalen.</p><div class="work__links"><a href="galerie.html">Zur Galerie →</a></div></article>
  </div>
</div></section>
</main>
<footer class="foot"><div class="wrap">
  <div><h2>Hand und Werk</h2><p>${esc(site.aboutShort || "")}</p><p><a href="mailto:${site.email}">${site.email}</a></p></div>
  <div><ul>${site.mainNav.map((n) => `<li><a href="${n.url}">${esc(n.label)}</a></li>`).join("")}</ul></div>
  <div><ul><li><a href="kontakt.html">Kontakt</a></li><li><a href="ueber-uns.html">Über uns</a></li><li><a href="impressum.html">Impressum</a></li><li><a href="datenschutz.html">Datenschutz</a></li></ul></div>
</div></footer>`;

fs.writeFileSync(path.join(root, "entwurf-a-farbregal.html"), page("a", "Farbregal", aCss, aBody));
fs.writeFileSync(path.join(root, "entwurf-b-bemalt.html"), page("b", "Bemalt", bCss, bBody));
fs.writeFileSync(path.join(root, "entwurf-c-galerie.html"), page("c", "Galerie", cCss, cBody));
console.log("3 Entwürfe geschrieben.");
