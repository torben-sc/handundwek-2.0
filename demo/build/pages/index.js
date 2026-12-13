/* Startseite – index.html
   Sektionen: Hero → Stores (alle vier, Katalog-Kacheln) → Specials (nur wenn welche laufen) → Events (Katalog-Kacheln) → So funktioniert’s → Gutscheine · Stempelkarte · Galerie (je ein Bild-Text-Band)
   Keine Eyebrows über den Überschriften (bewusst, siehe DESIGN-NOTES 28). */
const c = require("../components");

module.exports = ({ site, stores, events, specials }) => {
  const featuredEvents = events.filter((e) => e.featured);

  // Hero: vollbreiter Bild-Slider (Galerie-Querformate) mit nur der Überschrift,
  // darunter Text + Buttons. Bilder für den Slider: Querformat, mind. 1600 px breit empfohlen.
  const heroSlides = site.gallery.filter((g) => g.landscape).slice(0, 3); // höchstens drei ruhige Bilder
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
    <!-- WordPress: Gruppe "hero__text" mit zwei Absätzen; der zweite (hero__text-more) entfällt auf dem Handy -->
    <div class="hero__text">
      <p>Ein kreatives Wohnzimmer ohne Leistungsdruck: Such dir ein Keramikstück aus und bemal es ganz nach deinen Ideen.</p>
      <p class="hero__text-more">Komm spontan vorbei oder buche kostenlos deinen Platz.</p>
    </div>
    <div class="hero__actions btn-group">
      ${c.keramikMenu(stores)}
      ${c.button({ label: "Stores ansehen", url: "#stores", variant: "outline", className: "hero__more" })}
    </div>
  </div>
</section>`;

  const storesSection = c.section({
    id: "stores",
    label: "stores-title",
    content: `${c.sectionHeader({
      title: "Unsere Stores",
      id: "stores-title",
      action: `<a class="link-arrow" href="stores.html">Alle Stores</a>`
    })}
    ${c.cardGrid(stores.map(c.storeCardCatalog), 4, { swipe: true, cls: "card-grid--catalog" })}`
  });

  // Specials: kurzfristige Aktionen, Sektion entfällt, wenn gerade keine laufen
  const specialsSection = specials.length
    ? c.section({
        id: "specials",
        label: "specials-title",
        content: `${c.sectionHeader({
          title: "Specials des Monats",
          id: "specials-title",
          action: `<a class="link-arrow" href="specials.html">Alle ansehen</a>`
        })}
    ${c.specialGrid(specials, stores, { swipe: true })}`
      })
    : "";

  const eventsSection = c.section({
    id: "events",
    modifier: "alt",
    label: "events-title",
    content: `${c.sectionHeader({
      title: "Events",
      id: "events-title",
      action: `<a class="link-arrow" href="events.html">Alle Events</a>`
    })}
    ${c.cardGrid(featuredEvents.map(c.eventCardCatalog), 3, { swipe: true, cls: "card-grid--catalog" })}`
  });

  // Ablauf als eigene Sektion, mit Link zur FAQ
  const howSection = c.section({
    id: "ablauf",
    label: "how-title",
    content: `${c.sectionHeader({
      title: "So funktioniert’s",
      id: "how-title",
      action: c.button({ label: "Zu FAQ & Ablauf", url: "faq.html", variant: "outline" })
    })}
    ${c.steps(site.process.map(({ title, text }) => ({ title, text })), 4, "plain")}`
  });

  // Gutscheine, Stempelkarte, Galerie: je ein ruhiges Band (Bild + Text + Button), Bildseite wechselt
  const teaser = ({ id, image, alt, contain = false, reverse = false, title, text, button }) => c.section({
    id,
    modifier: "flush-top",
    label: `${id}-title`,
    content: `<div class="teaser${reverse ? " teaser--reverse" : ""}">
      <figure class="teaser__media${contain ? " teaser__media--contain" : ""}"><img src="${image}" alt="${c.esc(alt)}" loading="lazy"></figure>
      <div>
        <h2 class="teaser__title" id="${id}-title">${c.esc(title)}</h2>
        <p class="teaser__text">${c.esc(text)}</p>
        <div class="btn-group">${button}</div>
      </div>
    </div>`
  });
  const voucherSection = [
    teaser({ id: "gutscheine", image: "assets/images/gutschein.png", alt: "Hand und Werk Geschenkgutschein in zwei Händen", contain: true, title: "Verschenke kreative Zeit", text: "Den Gutschein kaufst du online und bekommst ihn direkt per E-Mail. Einlösbar in all unseren Stores.", button: c.button({ label: "Gutschein online kaufen", url: site.vouchers.shopUrl, variant: "primary", attrs: `target="_blank" rel="noopener"` }) }),
    teaser({ id: "stempelkarte", image: "assets/images/stempelkarte.png", alt: "Hand und Werk Stempelkarte mit zehn Feldern", contain: true, reverse: true, title: "10 Stempel = 1 Teil gratis", text: "Für jedes Teil gibt es einen Stempel auf deiner Stempelkarte. Mit zehn Stempeln suchst du dir ein Teil bis 10 € kostenlos aus.", button: c.button({ label: "Mehr zur Stempelkarte", url: "gutscheine.html#stempelkarte", variant: "outline" }) }),
    teaser({ id: "galerie", image: "assets/images/img_4815.jpeg", alt: "Person hält eine rot-weiß bemalte Schale", title: "Einfach kreativ werden", text: `${site.gallery.length} Eindrücke aus unseren Stores: bemalte Tassen, Teller, Schalen und kreative Momente.`, button: c.button({ label: "Zur Galerie", url: "galerie.html", variant: "outline" }) })
  ].join("\n");

  return {
    file: "index.html",
    html: c.layout({
      site,
      stores,
      title: "Keramik bemalen",
      active: "home",
      description: "Keramik selbst bemalen in Soest, Menden, Dortmund und Bad Sassendorf – ohne Vorkenntnisse, Platz kostenlos buchen.",
      body: [hero, storesSection, specialsSection, eventsSection, howSection, voucherSection].filter(Boolean).join("\n")
    })
  };
};
