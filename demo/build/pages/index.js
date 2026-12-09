/* Startseite – index.html
   Sektionen: Hero → Stores → Special Events → Gutscheine → Galerie → So funktioniert's → CTA */
const c = require("../components");

module.exports = ({ site, stores, events }) => {
  const specials = events.filter((e) => e.category === "special" && e.featured);

  const hero = `<section class="hero" aria-labelledby="hero-title">
  <div class="container hero__grid">
    <div class="hero__content">
      <span class="eyebrow">Willkommen bei Hand und Werk</span>
      <h1 class="hero__title" id="hero-title">Keramik bemalen, <em>ganz ohne</em> Vorkenntnisse.</h1>
      <p class="hero__text">Bei uns suchst du dir ein Keramikstück aus und bemalst es selbst. Unsere Studios funktionieren wie offene, kreative Workshops mit entspannter Atmosphäre. Du kannst spontan vorbeikommen oder kostenlos einen Tisch reservieren.</p>
      <div class="hero__actions btn-group">
        ${c.button({ label: "Tisch reservieren", url: "reservieren.html", variant: "primary", size: "lg", iconLeft: c.icon.calendar })}
        ${c.button({ label: "Standorte ansehen", url: "#stores", variant: "outline", size: "lg" })}
      </div>
      <ul class="hero__usps">
        <li>Reservierung kostenlos</li>
        <li>Farben, Glasur &amp; Brennen inklusive</li>
        <li>Für Jung und Alt</li>
      </ul>
    </div>
    <div class="hero__media">
      <img class="hero__image" src="assets/images/hero.jpg" alt="Hände bemalen eine rosa Keramiktasse mit feinem Pinsel" width="2048" height="1365" fetchpriority="high">
      <img class="hero__stamp" src="assets/images/logo.png" alt="" width="140" height="140">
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
      intro: "Such dir dein Studio aus – überall gilt: Keramik aussuchen, Platz nehmen, kreativ werden.",
      action: `<a class="link-arrow" href="stores.html">Alle Standorte</a>`
    })}
    <ul class="card-grid card-grid--4">
      ${stores.map((s) => `<li>${c.storeCard(s)}</li>`).join("\n      ")}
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
      intro: "Ob Babyfußabdruck, Workshop oder Kurgäste-Special – jedes Event hat seine eigene Seite mit allen Infos und Buchung.",
      action: c.button({ label: "Alle Events", url: "events.html", variant: "outline" })
    })}
    <ul class="card-grid card-grid--3">
      ${specials.map((e) => `<li>${c.eventCard(e, stores)}</li>`).join("\n      ")}
    </ul>`
  });

  const voucherSection = c.section({
    id: "gutscheine",
    label: "voucher-title",
    content: `<div class="teaser">
      <div class="teaser__media">
        <img class="teaser__image teaser__image--contain" src="assets/images/gutschein.png" alt="Hand und Werk Geschenkgutschein als Karte mit Umschlag" loading="lazy" width="1024" height="512">
      </div>
      <div class="teaser__content">
        <span class="eyebrow">Gutscheine</span>
        <h2 class="teaser__title" id="voucher-title">Verschenke kreative Zeit!</h2>
        <p class="teaser__text">Ihr könnt unsere Gutscheine ganz einfach online kaufen oder einen schönen Papiergutschein vor Ort im Studio erwerben. Alle Gutscheine sind in all unseren Studios einlösbar.</p>
        <div class="btn-group">
          ${c.button({ label: "Gutschein kaufen", url: "gutscheine.html", variant: "secondary" })}
        </div>
        <div class="teaser__aside">
          <h3>Unsere Stempelkarte</h3>
          <p>Für jedes Teil erhältst du einen Stempel. Sobald du zehn Stempel gesammelt hast, darfst du dir ein Teil deiner Wahl bis zu 10 Euro kostenlos aussuchen.</p>
        </div>
      </div>
    </div>`
  });

  const gallerySection = c.section({
    id: "galerie",
    modifier: "warm",
    label: "gallery-title",
    content: `${c.sectionHeader({
      eyebrow: "Galerie",
      title: "Einfach kreativ werden.",
      id: "gallery-title",
      intro: "Ein Vorgeschmack darauf, was du bei uns erschaffen kannst.",
      action: c.sliderControls("home-gallery")
    })}
    ${c.gallerySlider(site.gallery.slice(0, 8), "home-gallery")}
    <div class="section-cta">${c.button({ label: "Mehr Bilder", url: "galerie.html", variant: "outline" })}</div>`
  });

  const howSection = c.section({
    id: "ablauf",
    label: "how-title",
    content: `${c.sectionHeader({
      eyebrow: "So funktioniert’s",
      title: "In vier Schritten zu deinem Lieblingsstück",
      id: "how-title",
      action: `<a class="link-arrow" href="faq.html">Alle Fragen &amp; Antworten</a>`
    })}
    ${c.steps([
      { title: "Keramik aussuchen", text: "Wähle vor Ort deine Lieblingskeramik aus – zum Beispiel eine Tasse, einen Teller oder eine Schale.", image: "assets/images/img_4870.jpg" },
      { title: "Einweisung bekommen", text: "Wir erklären dir alles ganz in Ruhe und helfen jederzeit mit Techniken. Du brauchst keine Vorkenntnisse!", image: "assets/images/img_4912.jpg" },
      { title: "Kreativ werden", text: "Jetzt gestaltest du deine Keramik ganz nach deinen Vorstellungen – Farben und Material sind inklusive.", image: "assets/images/img_4937.jpeg" },
      { title: "Brennen & abholen", text: "Wir glasieren und brennen dein Kunstwerk. Spätestens nach 14 Tagen kannst du es abholen.", image: "assets/images/brennen.jpg" }
    ])}`
  });

  const cta = c.section({
    modifier: "flush-top",
    content: `<div class="cta-band">
      <div>
        <h2 class="cta-band__title">Lust, kreativ zu werden?</h2>
        <p class="cta-band__text">Reserviere kostenlos deinen Tisch in einem unserer vier Studios.</p>
      </div>
      ${c.button({ label: "Jetzt reservieren", url: "reservieren.html", variant: "light", size: "lg" })}
    </div>`
  });

  return {
    file: "index.html",
    html: c.layout({
      site,
      stores,
      title: "Keramik bemalen",
      active: "home",
      description: "Keramik selbst bemalen in Soest, Menden, Dortmund und Bad Sassendorf – ohne Vorkenntnisse, Tisch kostenlos reservieren.",
      body: [hero, storesSection, eventsSection, voucherSection, gallerySection, howSection, cta].join("\n")
    })
  };
};
