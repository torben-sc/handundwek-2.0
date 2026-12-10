/* Buchung – eine Übersicht plus EINE Seite je buchbarem Angebot.
     buchen.html                  → Übersicht: alle Angebote als Kacheln
     buchen-keramik-bemalen.html  → Keramik bemalen
     buchen-<event>.html          → Event
   Specials (kurzfristig) haben keine eigene Buchungsseite: ihre Kacheln stehen unten
   auf der Übersicht und führen direkt zum RequestHub-Formular.
   Auf der Angebotsseite steht direkt das RequestHub-Formular mit den Services dieses
   Angebots aus allen Stores (…/buchen?sv=<ID Soest>&sv=<ID Bad Sassendorf>).
   Den Store wählt man im Formular selbst.

   WordPress: /buchen/ (Übersicht) + Unterseiten /buchen/keramik-bemalen/, /buchen/jga/ …
   Formular = Custom-HTML-Block (Vorlage "Buchungsformular") mit dem iframe. */
const c = require("../components");

module.exports = ({ site, stores, events, specials }) => {
  const base = site.booking.baseUrl;
  const storeBySlug = Object.fromEntries(stores.map((s) => [s.slug, s]));
  const soest = storeBySlug.soest;

  // Keramik bemalen = Basis-Angebot, Service-IDs kommen aus stores.json
  const keramik = {
    slug: c.KERAMIK,
    title: "Keramik bemalen",
    categoryLabel: "",
    teaser: "Such dir ein Stück aus, bemale es ganz in Ruhe und hol es nach dem Brennen ab. Die Buchung ist kostenlos, du zahlst nur die Keramik.",
    image: soest.image,
    imageAlt: soest.imageAlt,
    price: "Platz kostenlos",
    stores: stores.map((s) => s.slug),
    bookingServices: Object.fromEntries(stores.filter((s) => s.bookingServiceId).map((s) => [s.slug, s.bookingServiceId])),
    detailUrl: "stores.html",
    detailLabel: "Alle Stores ansehen"
  };
  const offers = [
    keramik,
    ...events.map((e) => ({ ...e, detailUrl: `event-${e.slug}.html`, detailLabel: `Mehr zu ${e.title}` }))
  ];

  /* ---- Übersicht ---- */
  const overview = {
    file: "buchen.html",
    html: c.layout({
      site,
      stores,
      title: "Buchen",
      active: "buchen",
      description: "Keramik bemalen, Events und Specials bei Hand und Werk direkt online buchen.",
      body: [
        c.pageHero({
          crumbs: [{ label: "Buchen" }],
          title: "Buchen",
          intro: "Was möchtest du buchen? Wähl dein Angebot, Store und Termin suchst du dann direkt im Formular aus."
        }),
        c.section({
          label: "booking-offers",
          content: `${c.sectionHeader({ title: "Unsere Angebote", id: "booking-offers" })}
    ${c.cardGrid(offers.map((o) => c.eventCardCompact(o, { href: c.bookingPage(o.slug) })), 3)}`
        }),
        specials.length
          ? c.section({
              modifier: "alt",
              label: "booking-specials",
              content: `${c.sectionHeader({ eyebrow: "Nur für kurze Zeit", title: "Aktuelle Specials", id: "booking-specials", action: `<a class="link-arrow" href="specials.html">Alle Specials</a>` })}
    ${c.specialGrid(specials, stores)}`
            })
          : ""
      ].filter(Boolean).join("\n")
    })
  };

  /* ---- Eine Seite je Angebot ---- */
  const cityList = (list) =>
    list.length > 1 ? `${list.slice(0, -1).join(", ")} und ${list[list.length - 1]}` : list[0] || "";
  const offerPage = (o) => {
    const offerStores = o.stores.map((slug) => storeBySlug[slug]).filter(Boolean);
    const online = offerStores.filter((s) => o.bookingServices[s.slug]);
    const offline = offerStores.filter((s) => !o.bookingServices[s.slug]).map((s) => s.city);
    const url = online.length ? `${base}?${online.map((s) => `sv=${o.bookingServices[s.slug]}`).join("&")}` : "";
    const form = url
      ? `<div class="booking-embed">
        <iframe class="booking-embed__frame" src="${c.esc(url)}" title="Buchungsformular ${c.esc(o.title)}" loading="lazy"></iframe>
        <p class="booking-embed__fallback">Formular wird nicht angezeigt? <a href="${c.esc(url)}" target="_blank" rel="noopener">In neuem Tab öffnen</a></p>
      </div>`
      : `<div class="booking-embed booking-embed--missing">
        <p>${c.esc(o.title)} kannst du noch nicht online buchen. Schreib uns, dann vereinbaren wir deinen Termin persönlich: <a href="kontakt.html">Kontakt aufnehmen</a></p>
      </div>`;
    const note = url && offline.length
      ? `\n      <p class="booking__note">In ${cityList(offline)} kannst du ${c.esc(o.title)} noch nicht online buchen. <a href="kontakt.html">Schreib uns</a>, dann klären wir deinen Termin persönlich.</p>`
      : "";
    return {
      file: c.bookingPage(o.slug),
      html: c.layout({
        site,
        stores,
        title: `${o.title} buchen`,
        active: "buchen",
        description: `${o.title} bei Hand und Werk online buchen: Store und Termin direkt im Formular wählen.`,
        body: [
          c.pageHero({
            crumbs: [{ label: "Buchen", url: "buchen.html" }, { label: o.title }],
            title: `${c.esc(o.title)} buchen`,
            intro: c.esc(o.teaser)
          }),
          c.section({
            label: "booking-form",
            content: `<div class="booking">
      <h2 class="visually-hidden" id="booking-form">Buchungsformular</h2>
      ${form}${note}
      <p><a class="link-arrow" href="${o.detailUrl}">${c.esc(o.detailLabel)}</a></p>
    </div>`
          })
        ].join("\n")
      })
    };
  };

  return [overview, ...offers.map(offerPage)];
};
