/* Startseite – index.html
   Sektionen: Hero → Stores (kompakt) → Special Events (kompakt) → So funktioniert’s (+ FAQ-Link) → Bento (Gutscheine groß, Galerie, Stempelkarte) */
const c = require("../components");

module.exports = ({ site, stores, events }) => {
  const specials = events.filter((e) => e.category === "special" && e.featured);

  // Hero: vollbreiter Bild-Slider (Galerie-Querformate) mit nur der Überschrift,
  // darunter Text + Buttons. Bilder für den Slider: Querformat, mind. 1600 px breit empfohlen.
  const heroSlides = site.gallery.filter((g) => g.landscape);
  const hero = `<section class="hero" aria-labelledby="hero-title">
  <div class="hero__stage" data-hero-slider>
    <ul class="hero__slides">
      ${heroSlides
        .map(
          (g, i) => `<li class="hero__slide${i === 0 ? " is-active" : ""}"><img src="${g.src}" alt="${c.esc(g.alt)}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></li>`
        )
        .join("\n      ")}
    </ul>
    <div class="container hero__overlay">
      <h1 class="hero__title" id="hero-title">Keramik bemalen, <em>ganz ohne</em> Vorkenntnisse.</h1>
    </div>
    <button class="hero__pause" type="button" aria-label="Bildwechsel anhalten" data-hero-pause>
      <span class="hero__pause-icon" aria-hidden="true"></span>
    </button>
  </div>
  <div class="container hero__intro">
    <p class="hero__text">Such dir ein Keramikstück aus und bemal es selbst – in entspannter Workshop-Atmosphäre. Komm spontan vorbei oder reserviere kostenlos deinen Tisch.</p>
    <div class="hero__actions btn-group">
      ${c.button({ label: "Tisch reservieren", url: "reservieren.html", variant: "primary", iconLeft: c.icon.calendar })}
      ${c.button({ label: "Stores ansehen", url: "#stores", variant: "outline" })}
    </div>
  </div>
</section>`;

  const storesSection = c.section({
    id: "stores",
    label: "stores-title",
    content: `${c.sectionHeader({
      eyebrow: "Unsere Stores",
      title: "Vier Stores, ein Gefühl",
      id: "stores-title",
      action: `<a class="link-arrow" href="stores.html">Alle Stores</a>`
    })}
    <ul class="card-grid card-grid--4 card-grid--swipe" aria-label="Stores">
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

  // Ablauf als eigene Sektion, mit Link zur FAQ
  const howSection = c.section({
    id: "ablauf",
    label: "how-title",
    content: `${c.sectionHeader({
      eyebrow: "So funktioniert’s",
      title: "In vier Schritten zu deinem Lieblingsstück",
      id: "how-title",
      action: c.button({ label: "Zu FAQ & Ablauf", url: "faq.html", variant: "outline" })
    })}
    ${c.steps([
      { title: "Aussuchen", text: "Wähle vor Ort deine Keramik – Tasse, Teller, Schale und mehr." },
      { title: "Einweisung", text: "Wir erklären dir alles in Ruhe. Vorkenntnisse brauchst du nicht." },
      { title: "Bemalen", text: "Gestalte dein Stück ganz nach deinen Vorstellungen." },
      { title: "Brennen & abholen", text: "Wir glasieren und brennen. Spätestens nach 14 Tagen abholbereit." }
    ], 4, "compact")}`
  });

  // Gutscheine (groß), Galerie, Stempelkarte gebündelt in einem Bento-Raster
  const discoverSection = c.section({
    id: "entdecken",
    modifier: "flush-top",
    label: "discover-title",
    content: `${c.sectionHeader({ eyebrow: "Mehr entdecken", title: "Schenken & stöbern", id: "discover-title" })}
    ${c.bento([
      { size: "large", tone: "split", image: "assets/images/gutschein.png", imageAlt: "Hand und Werk Geschenkgutschein", eyebrow: "Gutscheine", title: "Verschenke kreative Zeit!", text: "Online kaufen oder vor Ort – in allen Stores einlösbar.", url: "gutscheine.html", linkLabel: "Gutschein kaufen" },
      { size: "wide", tone: "image", image: "assets/images/img_4815.jpeg", imageAlt: "Person hält eine rot-weiß bemalte Schale", eyebrow: "Galerie", title: "Einfach kreativ werden.", text: `${site.gallery.length} Eindrücke aus unseren Stores`, url: "galerie.html", linkLabel: "Zur Galerie" },
      { size: "wide", tone: "blush", eyebrow: "Stempelkarte", title: "10 Stempel = 1 Teil gratis", text: "Für jedes Teil gibt es einen Stempel. Mit zehn Stempeln suchst du dir ein Teil bis 10 € kostenlos aus.", url: "gutscheine.html#stempelkarte", linkLabel: "Mehr erfahren" }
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
      body: [hero, storesSection, eventsSection, howSection, discoverSection].join("\n")
    })
  };
};
