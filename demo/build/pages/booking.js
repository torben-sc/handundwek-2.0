/* Buchung – buchen.html: EINE Buchungsseite für Keramik bemalen UND alle Events & Specials.
   Eingebettet wird das RequestHub-Formular (dasselbe Tool wie auf der aktuellen Website).
   Was gebucht wird, steuert die URL:
     buchen.html                 → Keramik bemalen (alle Stores mit RequestHub-Service)
     buchen.html?store=soest     → Keramik bemalen in diesem Store
     buchen.html?event=jga       → dieses Event/Special, im Formular nur noch Store wählen
   Ohne JS bleibt das Standardformular (Keramik bemalen) stehen.
   WordPress: eine Seite /buchen/ mit Custom-HTML-Block (iframe) + kleinem Script, das ?event / ?store
   auf das ACF-Feld bookingUrl (Event) bzw. bookingServiceId (Store) abbildet. */
const c = require("../components");

module.exports = ({ site, stores, events }) => {
  const b = site.booking;

  // Alle buchbaren Angebote für Auswahl und Script
  const offers = [
    { key: "", title: "Keramik bemalen", url: b.defaultUrl },
    ...events.map((e) => ({ key: e.slug, title: e.title, url: e.bookingUrl || "" }))
  ];
  const storeUrls = Object.fromEntries(
    stores.filter((s) => s.bookingServiceId).map((s) => [s.slug, `${b.baseUrl}?sv=${s.bookingServiceId}`])
  );

  const data = {
    offers: Object.fromEntries(offers.map((o) => [o.key, { title: o.title, url: o.url }])),
    stores: storeUrls,
    storeNames: Object.fromEntries(stores.map((s) => [s.slug, s.city]))
  };

  return {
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
          intro: "Wähle Store und Termin und sichere dir deinen Platz. Die Buchung zum Keramikbemalen ist kostenlos, du zahlst nur die Keramik."
        }),
        c.section({
          label: "booking-title",
          content: `<div class="booking">
      <div class="booking__head">
        <div>
          <span class="eyebrow">Du buchst</span>
          <h2 class="booking__title" id="booking-title" data-booking-title>Keramik bemalen</h2>
        </div>
        ${c.field({
          label: "Angebot wechseln",
          name: "offer",
          type: "select",
          attrs: `data-booking-offer`,
          options: offers.map((o) => ({ value: o.key, label: o.title }))
        })}
      </div>
      <div class="booking-embed" data-booking-embed>
        <iframe class="booking-embed__frame" src="${c.esc(b.defaultUrl)}" title="Buchungsformular Hand und Werk" data-booking-frame></iframe>
        <p class="booking-embed__fallback">Formular wird nicht angezeigt? <a href="${c.esc(b.defaultUrl)}" target="_blank" rel="noopener" data-booking-link>In neuem Tab öffnen</a></p>
      </div>
      <div class="booking-embed booking-embed--missing" data-booking-missing hidden>
        <p>Für dieses Angebot wird das Buchungsformular noch angelegt. Bis dahin vereinbaren wir Termine persönlich: <a href="kontakt.html">Kontakt aufnehmen</a></p>
      </div>
    </div>
    <script type="application/json" id="booking-data">${JSON.stringify(data)}</script>`
        })
      ].join("\n")
    })
  };
};
