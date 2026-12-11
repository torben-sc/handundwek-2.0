/* Events – events.html (Übersicht mit Kategoriefilter) + event-{slug}.html (ein Template für alle Events)
   Events = dauerhafte Angebote und Anlässe mit eigener Seite. Kurzfristige Specials: specials.js.
   WordPress: Archiv + Single-Template des Custom Post Types "Event" (siehe WORDPRESS-NOTES.md) */
const c = require("../components");

module.exports = ({ site, stores, events }) => {
  const storeBySlug = (slug) => stores.find((s) => s.slug === slug);

  /* ---------------- Übersicht ---------------- */
  const overview = {
    file: "events.html",
    html: c.layout({
      site,
      stores,
      title: "Events",
      active: "events",
      description: "Feiern und besondere Angebote bei Hand und Werk: Babyfußabdruck, Kindergeburtstag, JGA, Teamevents und mehr.",
      body: [
        c.pageHero({
          crumbs: [{ label: "Events" }],
          title: "Events",
          intro: "Ob Babyfußabdruck, Kindergeburtstag oder Teamevent: Hier findest du alle Anlässe und besonderen Angebote. Gruppen ab sieben Personen buchen ihre kreative Auszeit als Event. Kurzfristige Aktionen findest du unter <a href=\"specials.html\">Specials des Monats</a>."
        }),
        c.section({
          label: "events-list-title",
          content: `<h2 class="visually-hidden" id="events-list-title">Alle Events</h2>
    ${c.filterBar(
      [
        { value: "alle", label: "Alle" },
        { value: "angebot", label: "Besondere Angebote" },
        { value: "anlass", label: "Feiern & Anlässe" }
      ],
      "Nach Art filtern"
    )}
    ${c.cardGrid(events.map((e) => c.eventCardCatalog(e, { stores, filter: true, teaser: true })), 3, { cls: "card-grid--catalog js-filter-items" })}
    ${c.filterEmpty("Keine Events in dieser Kategorie.")}`
        }),
        c.section({
          label: "groups-title",
          content: `${c.sectionHeader({ title: "Feiern bei Hand und Werk", id: "groups-title" })}
    ${c.factList([
      { label: "bis 30", value: "Personen pro Event, Kindergeburtstage bis 25 Kinder" },
      { label: "10 € p. P.", value: "zzgl. Keramik, ein Getränk inklusive" },
      { label: "exklusiv", value: "Store auf Wunsch ganz für euch allein" }
    ], "fact-list--prices")}`
        }),
        c.section({
          modifier: "flush-top",
          content: c.ctaBand({
            title: "Euer Anlass ist nicht dabei?",
            text: "Schreibt uns – wir finden gemeinsam das passende Format.",
            actions: c.button({ label: "Kontakt aufnehmen", url: "kontakt.html", variant: "outline" })
          })
        })
      ].join("\n")
    })
  };

  /* ---------------- Detailseiten ---------------- */
  const detail = (e) => {
    const eventStores = e.stores.map(storeBySlug).filter(Boolean);
    const related = events.filter((x) => x.slug !== e.slug && x.category === e.category).slice(0, 3);

    const hero = c.detailHero({
      crumbs: [{ label: "Events", url: "events.html" }, { label: e.title }],
      media: `<figure><img src="${e.image}" alt="${c.esc(e.imageAlt)}" width="1024" height="683"></figure>`,
      title: c.esc(e.title),
      intro: c.esc(e.teaser),
      facts: [
        { label: "Preis", value: `${c.esc(e.price)}${e.priceNote ? `<br><span class="field__help">${c.esc(e.priceNote)}</span>` : ""}` },
        { label: "Dauer", value: c.esc(e.duration) },
        { label: "Gruppengröße", value: c.esc(e.groupSize) },
        { label: "Termine", value: c.esc(e.dates) },
        { label: "Stores", value: eventStores.map((s) => `<a href="store-${s.slug}.html">${c.esc(s.city)}</a>`).join(", ") }
      ],
      actions: [
        c.bookingMenu(e.bookingOptions),
        c.button({ label: "Frage stellen", url: "kontakt.html", variant: "outline" })
      ].join(""),
      note:
        e.bookingType === "request"
          ? "Termine auf Anfrage: Schick uns deinen Wunschtermin, wir melden uns mit einer Bestätigung oder einem Alternativvorschlag."
          : ""
    });

    // Eigener Text nur, wenn er nicht nur den Teaser wiederholt (sonst entfällt der Abschnitt)
    const norm = (t) => t.replace(/[^a-zäöüß]/gi, "").toLowerCase().slice(0, 40);
    const ownText = e.description.filter((p) => norm(p) !== norm(e.teaser));
    const includes = `<h3 class="info-card__title">Das ist inklusive</h3>
        ${c.checkList(e.includes)}`;

    const body = ownText.length
      ? c.section({
          label: "event-about-title",
          content: `<div class="layout-aside">
      <div>
        ${c.sectionHeader({ title: "Was euch erwartet", id: "event-about-title" })}
        <div class="prose">
          ${ownText.map((p) => `<p>${c.esc(p)}</p>`).join("\n          ")}
        </div>
      </div>
      <aside class="layout-aside__side info-card" aria-label="Leistungen">
        ${includes}
      </aside>
    </div>`
        })
      : c.section({
          label: "event-includes-title",
          content: `<div class="info-card info-card--solo">
        <h2 class="info-card__title" id="event-includes-title">Das ist inklusive</h2>
        ${c.checkList(e.includes)}
      </div>`
        });

    const relatedSection = related.length
      ? c.section({
          label: "related-title",
          content: `${c.sectionHeader({
            title: "Weitere Events",
            id: "related-title",
            action: `<a class="link-arrow" href="events.html">Alle Events</a>`
          })}
    ${c.cardGrid(related.map((x) => c.eventCardCatalog(x)), 3, { swipe: true, cls: "card-grid--catalog" })}`
        })
      : "";

    return {
      file: `event-${e.slug}.html`,
      html: c.layout({
        site,
        stores,
        title: e.title,
        active: "events",
        description: e.teaser,
        body: [hero, body, relatedSection].filter(Boolean).join("\n")
      })
    };
  };

  return [overview, ...events.map(detail)];
};
