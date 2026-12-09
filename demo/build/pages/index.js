/* Startseite – index.html
   Sektionen: Hero → Stores (kompakt) → Special Events (kompakt) → Bento (Galerie, Gutscheine, Ablauf, Stempelkarte) */
const c = require("../components");

module.exports = ({ site, stores, events }) => {
  const specials = events.filter((e) => e.category === "special" && e.featured);

  const hero = `<section class="hero" aria-labelledby="hero-title">
  <div class="hero__media">
    <img class="hero__image" src="assets/images/hero.jpg" alt="Hände bemalen eine rosa Keramiktasse mit feinem Pinsel" width="2048" height="1365" fetchpriority="high">
  </div>
  <img class="hero__stamp" src="assets/images/logo.png" alt="" width="128" height="128">
  <div class="container hero__inner">
    <div class="hero__content">
      <span class="eyebrow">Willkommen bei Hand und Werk</span>
      <h1 class="hero__title" id="hero-title">Keramik bemalen, <em>ganz ohne</em> Vorkenntnisse.</h1>
      <p class="hero__text">Such dir ein Keramikstück aus und bemal es selbst – in entspannter Workshop-Atmosphäre. Komm spontan vorbei oder reserviere kostenlos deinen Tisch.</p>
      <div class="hero__actions btn-group">
        ${c.button({ label: "Tisch reservieren", url: "reservieren.html", variant: "primary", size: "lg", iconLeft: c.icon.calendar })}
        ${c.button({ label: "Standorte ansehen", url: "#stores", variant: "outline-light", size: "lg" })}
      </div>
      <ul class="hero__usps">
        <li>Reservierung kostenlos</li>
        <li>Farben, Glasur &amp; Brennen inklusive</li>
        <li>Für Jung und Alt</li>
      </ul>
    </div>
  </div>
</section>`;

  const storesSection = c.section({
    id: "stores",
    label: "stores-title",
    content: `${c.sectionHeader({
      eyebrow: "Unsere Studios",
      title: "Vier Studios, ein Gefühl",
      id: "stores-title",
      action: `<a class="link-arrow" href="stores.html">Alle Standorte</a>`
    })}
    <ul class="card-grid card-grid--4 card-grid--swipe" aria-label="Studios">
      ${stores.map((s) => `<li>${c.storeCardCompact(s)}</li>`).join("\n      ")}
    </ul>`
  });

  const eventsSection = c.section({
    id: "specials",
    modifier: "alt",
    label: "specials-title",
    content: `${c.sectionHeader({
      eyebrow: "Specials & Workshops",
      title: "Besondere Momente in Keramik",
      id: "specials-title",
      action: `<a class="link-arrow" href="events.html">Alle Events</a>`
    })}
    <ul class="card-grid card-grid--3 card-grid--swipe" aria-label="Special Events">
      ${specials.map((e) => `<li>${c.eventCardCompact(e)}</li>`).join("\n      ")}
    </ul>`
  });

  // Gutschein, Galerie, Ablauf, Stempelkarte gebündelt in einem Bento-Raster
  const discoverSection = c.section({
    id: "entdecken",
    label: "discover-title",
    content: `${c.sectionHeader({ eyebrow: "Mehr entdecken", title: "Schenken, stöbern, loslegen", id: "discover-title" })}
    ${c.bento([
      { size: "large", tone: "image", image: "assets/images/img_4815.jpeg", imageAlt: "Person hält eine rot-weiß bemalte Schale", eyebrow: "Galerie", title: "Einfach kreativ werden.", text: `${site.gallery.length} Eindrücke aus unseren Studios`, url: "galerie.html", linkLabel: "Zur Galerie" },
      { size: "wide", tone: "split", image: "assets/images/gutschein.png", imageAlt: "Hand und Werk Geschenkgutschein", eyebrow: "Gutscheine", title: "Verschenke kreative Zeit!", text: "Online kaufen oder vor Ort – in allen Studios einlösbar.", url: "gutscheine.html", linkLabel: "Gutschein kaufen" },
      { size: "small", tone: "sand", eyebrow: "So funktioniert’s", title: "In 4 Schritten", list: ["Aussuchen", "Bemalen", "Brennen", "Abholen"], url: "faq.html", linkLabel: "Ablauf & FAQ" },
      { size: "small", tone: "blush", eyebrow: "Stempelkarte", title: "10 Stempel = 1 Teil gratis", text: "Für jedes Teil ein Stempel – das zehnte bis 10 € geht auf uns.", url: "gutscheine.html#stempelkarte", linkLabel: "Mehr erfahren" }
    ])}`
  });

  return {
    file: "index.html",
    html: c.layout({
      site,
      stores,
      title: "Keramik bemalen",
      active: "home",
      description: "Keramik selbst bemalen in Soest, Menden, Dortmund und Bad Sassendorf – ohne Vorkenntnisse, Tisch kostenlos reservieren.",
      body: [hero, storesSection, eventsSection, discoverSection].join("\n")
    })
  };
};
