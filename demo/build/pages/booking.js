/* Buchung – eine Übersicht plus EIN Formular je Angebot UND Store.
     buchen.html                          → Übersicht: alle Angebote als Kacheln, "Buchen" öffnet das Store-Menü
     buchen-keramik-bemalen-<store>.html  → Keramik bemalen in diesem Store
     buchen-<event>-<store>.html          → Event in diesem Store
   Jede Seite lädt das RequestHub-Formular genau eines Services (…/buchen?sv=<ID>).
   Seiten gibt es nur für Stores mit Service-ID, sonst führt das Menü zum Kontaktformular.
   Specials haben keine Buchungsseiten: ihr Menü führt direkt zu RequestHub.

   WordPress: /buchen/ (Übersicht) + Unterseiten /buchen/keramik-bemalen-soest/, /buchen/jga-bad-sassendorf/ …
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
    bookingServices: c.keramikServices(stores),
    bookingOptions: c.keramikOptions(stores),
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
          intro: "Was möchtest du buchen? Klick bei deinem Angebot auf „Buchen“ und wähl deinen Store, dann kommst du direkt zum passenden Formular."
        }),
        c.section({
          label: "booking-offers",
          content: `${c.sectionHeader({ title: "Unsere Angebote", id: "booking-offers" })}
    ${c.cardGrid(offers.map((o) => c.eventCardCompact(o, { href: o.detailUrl })), 3)}`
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

  /* ---- Eine Seite je Angebot und Store ---- */
  const offerPage = (o, store) => {
    const url = `${base}?sv=${o.bookingServices[store.slug]}`;
    const others = o.bookingOptions.filter((opt) => opt.url !== c.bookingPage(o.slug, store.slug));
    const othersLine = others.length
      ? `\n      <p class="booking__note">Lieber in einem anderen Store? ${others.map((opt) => `<a href="${c.esc(opt.url)}">${c.esc(opt.label)}</a>`).join(" · ")}</p>`
      : "";
    return {
      file: c.bookingPage(o.slug, store.slug),
      html: c.layout({
        site,
        stores,
        title: `${o.title} buchen – ${store.city}`,
        active: "buchen",
        description: `${o.title} bei Hand und Werk ${store.city} online buchen.`,
        body: [
          c.pageHero({
            crumbs: [{ label: "Buchen", url: "buchen.html" }, { label: o.title, url: o.detailUrl }, { label: store.city }],
            eyebrow: `Hand und Werk ${c.esc(store.city)}`,
            title: `${c.esc(o.title)} buchen`,
            intro: c.esc(o.teaser)
          }),
          c.section({
            label: "booking-form",
            content: `<div class="booking">
      <h2 class="visually-hidden" id="booking-form">Buchungsformular</h2>
      <div class="booking-embed">
        <iframe class="booking-embed__frame" src="${c.esc(url)}" title="Buchungsformular ${c.esc(o.title)} ${c.esc(store.city)}" loading="lazy"></iframe>
        <p class="booking-embed__fallback">Formular wird nicht angezeigt? <a href="${c.esc(url)}" target="_blank" rel="noopener">In neuem Tab öffnen</a></p>
      </div>${othersLine}
      <p><a class="link-arrow" href="${o.detailUrl}">${c.esc(o.detailLabel)}</a></p>
    </div>`
          })
        ].join("\n")
      })
    };
  };

  const pages = offers.flatMap((o) =>
    o.stores.map((slug) => storeBySlug[slug]).filter((st) => st && o.bookingServices[st.slug]).map((st) => offerPage(o, st))
  );

  return [overview, ...pages];
};
