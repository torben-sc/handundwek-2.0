/* Startseite – index.html
   Sektionen: Hero → Stores (kompakt) → Specials (nur wenn welche laufen) → Events (kompakt) → So funktioniert’s (+ FAQ-Link) → Bento (Gutscheine groß, Galerie, Stempelkarte) */
const c = require("../components");

module.exports = ({ site, stores, events, specials }) => {
  const featuredEvents = events.filter((e) => e.featured);

  // Hero: vollbreiter Bild-Slider (Galerie-Querformate) mit nur der Überschrift,
  // darunter Text + Buttons. Bilder für den Slider: Querformat, mind. 1600 px breit empfohlen.
  const heroSlides = site.gallery.filter((g) => g.landscape);
  const hero = `<section class="hero" aria-labelledby="hero-title">
  <!-- WordPress: Gruppe "hero__stage js-hero-slider" mit Bild-Blöcken (Klasse hero__slide) + Überschrift.
       Den Pause-Button erzeugt das Script. -->
  <div class="hero__stage js-hero-slider">
    ${heroSlides
      .map((g, i) => `<figure class="hero__slide"><img src="${g.src}" alt="${c.esc(g.alt)}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></figure>`)
      .join("\n    ")}
    <div class="container hero__overlay">
      <h1 class="hero__title" id="hero-title">Keramik bemalen, <em>ganz ohne</em> Vorkenntnisse.</h1>
    </div>
  </div>
  <div class="container hero__intro">
    <p class="hero__text">Such dir ein Keramikstück aus und bemal es selbst – in entspannter Workshop-Atmosphäre. Komm spontan vorbei oder buche kostenlos deinen Platz.</p>
    <div class="hero__actions btn-group">
      ${c.button({ label: "Buchen", url: "buchen.html", variant: "primary", iconLeft: c.icon.calendar })}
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
    ${c.cardGrid(stores.map(c.storeCardCompact), 4, { swipe: true })}`
  });

  // Specials: kurzfristige Aktionen, Sektion entfällt, wenn gerade keine laufen
  const specialsSection = specials.length
    ? c.section({
        id: "specials",
        label: "specials-title",
        content: `${c.sectionHeader({
          eyebrow: "Specials",
          title: "Nur für kurze Zeit",
          id: "specials-title",
          action: `<a class="link-arrow" href="specials.html">Alle Specials</a>`
        })}
    ${c.specialGrid(specials, stores, { swipe: true })}`
      })
    : "";

  const eventsSection = c.section({
    id: "events",
    modifier: "alt",
    label: "events-title",
    content: `${c.sectionHeader({
      eyebrow: "Events",
      title: "Besondere Momente in Keramik",
      id: "events-title",
      action: `<a class="link-arrow" href="events.html">Alle Events</a>`
    })}
    ${c.cardGrid(featuredEvents.map(c.eventCardCompact), 3, { swipe: true })}`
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
    ${c.steps(site.process.map(({ title, text }) => ({ title, text })), 4, "compact")}`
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
      description: "Keramik selbst bemalen in Soest, Menden, Dortmund und Bad Sassendorf – ohne Vorkenntnisse, Platz kostenlos buchen.",
      body: [hero, storesSection, specialsSection, eventsSection, howSection, discoverSection].filter(Boolean).join("\n")
    })
  };
};
