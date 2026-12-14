/* Startseite – index.html  (Stil „Galerie“, DESIGN-NOTES 36)
   Sektionen: Hero (Bild vollbreit + Schild) → Stores (versetzt gehängt) → Specials (nur wenn welche laufen) → Events (quadratisch) → So funktioniert’s (Bildfolge) → Extras-Band (Gutschein groß · Stempelkarte · Galerie)
   Keine Eyebrows über den Überschriften (bewusst, siehe DESIGN-NOTES 28). */
const c = require("../components");

module.exports = ({ site, stores, events, specials }) => {
  const featuredEvents = events.filter((e) => e.featured);

  // Hero: vollbreiter Bild-Slider (Galerie-Querformate) ohne Text darauf,
  // darunter das „Schild“: Überschrift · Text · Buttons. Bilder für den Slider: Querformat, mind. 1600 px breit empfohlen.
  const heroSlides = site.gallery.filter((g) => g.landscape).slice(0, 3); // höchstens drei ruhige Bilder
  const hero = `<section class="hero" aria-labelledby="hero-title">
  <!-- WordPress: Gruppe "hero__stage js-hero-slider" (volle Breite) mit Bild-Blöcken (Klasse hero__slide).
       Den Pause-Button erzeugt das Script. -->
  <div class="hero__stage js-hero-slider">
    ${heroSlides
      .map((g, i) => `<figure class="hero__slide"><img src="${g.src}" alt="${c.esc(g.alt)}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></figure>`)
      .join("\n    ")}
  </div>
  <div class="container hero__intro">
    <h1 class="hero__title" id="hero-title">Keramik bemalen, ganz ohne Vorkenntnisse.</h1>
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
    ${c.cardGrid(stores.map(c.storeCardCatalog), 4, { swipe: true, cls: "card-grid--catalog card-grid--hang" })}`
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
    label: "events-title",
    content: `${c.sectionHeader({
      title: "Events",
      id: "events-title",
      action: `<a class="link-arrow" href="events.html">Alle Events</a>`
    })}
    ${c.cardGrid(featuredEvents.map(c.eventCardCatalog), 3, { swipe: true, cls: "card-grid--catalog card-grid--square" })}`
  });

  // Ablauf als Bildfolge (vier Fotos mit Nummer), Link zur FAQ
  const howSection = c.section({
    id: "ablauf",
    label: "how-title",
    content: `${c.sectionHeader({
      title: "So funktioniert’s",
      id: "how-title",
      action: `<a class="link-arrow" href="faq.html">FAQ & Ablauf</a>`
    })}
    ${c.steps(site.process, 4)}`
  });

  // Gutschein, Stempelkarte, Galerie: ein eigenes, abgesetztes Band. Der Gutschein ist groß und Bordeaux,
  // Stempelkarte und Galerie sind zwei kleine Karten daneben. Die Anker #gutscheine, #stempelkarte, #galerie bleiben.
  const extraCard = ({ id, image, alt, contain = false, title, text, link }) => `<article class="extras__card" id="${id}" aria-labelledby="${id}-title">
      <figure class="extras__card-media${contain ? " extras__card-media--contain" : ""}"><img src="${image}" alt="${c.esc(alt)}" loading="lazy"></figure>
      <h3 class="extras__card-title" id="${id}-title">${c.esc(title)}</h3>
      <p class="extras__card-text">${c.esc(text)}</p>
      ${link}
    </article>`;
  const voucherSection = `<section class="extras" aria-label="Gutscheine, Stempelkarte und Galerie">
  <div class="container extras__grid">
    <article class="voucher" id="gutscheine" aria-labelledby="gutscheine-title">
      <figure class="voucher__media"><img src="assets/images/gutschein.png" alt="Hand und Werk Geschenkgutschein in zwei Händen" loading="lazy"></figure>
      <div>
        <h2 class="voucher__title" id="gutscheine-title">Verschenke kreative Zeit</h2>
        <p class="voucher__text">Den Gutschein kaufst du online und bekommst ihn direkt per E-Mail. Einlösbar in all unseren Stores.</p>
        <div class="btn-group">${c.button({ label: "Gutschein online kaufen", url: site.vouchers.shopUrl, variant: "primary", size: "lg", attrs: `target="_blank" rel="noopener"` })}</div>
      </div>
    </article>
    ${extraCard({ id: "stempelkarte", image: "assets/images/stempelkarte.png", alt: "Hand und Werk Stempelkarte mit zehn Feldern", contain: true, title: "10 Stempel = 1 Teil gratis", text: "Für jedes Teil gibt es einen Stempel. Mit zehn Stempeln suchst du dir ein Teil bis 10 € kostenlos aus.", link: `<a class="link-arrow" href="gutscheine.html#stempelkarte">Mehr zur Stempelkarte</a>` })}
    ${extraCard({ id: "galerie", image: "assets/images/img_4815.jpeg", alt: "Person hält eine rot-weiß bemalte Schale", title: "Einfach kreativ werden", text: `${site.gallery.length} Eindrücke aus unseren Stores: bemalte Tassen, Teller, Schalen und kreative Momente.`, link: `<a class="link-arrow" href="galerie.html">Zur Galerie</a>` })}
  </div>
</section>`;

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
