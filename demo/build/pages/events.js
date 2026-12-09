/* Events – events.html (Übersicht mit Kategoriefilter) + event-{slug}.html (ein Template für alle Events)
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
      title: "Events & Specials",
      active: "events",
      description: "Specials, Workshops und Feiern bei Hand und Werk: Babyfußabdruck, Kindergeburtstag, JGA, Teamevents und mehr.",
      body: [
        c.pageHero({
          crumbs: [{ label: "Events" }],
          title: "Events &amp; Specials",
          intro: "Ob Babyfußabdruck, Workshop oder Geburtstag: Hier findest du alle Specials und Anlässe. Gruppen ab sieben Personen buchen ihre kreative Auszeit als Event."
        }),
        c.section({
          label: "events-list-title",
          content: `<h2 class="visually-hidden" id="events-list-title">Alle Events</h2>
    ${c.filterBar(
      [
        { value: "alle", label: "Alle" },
        { value: "special", label: "Specials & Workshops" },
        { value: "anlass", label: "Feiern & Anlässe" }
      ],
      "event-list",
      "Nach Art filtern",
      "category"
    )}
    <ul class="card-grid card-grid--3" id="event-list">
      ${events.map((e) => `<li>${c.eventCard(e, stores)}</li>`).join("\n      ")}
    </ul>
    <p class="empty-state" id="event-list-empty" hidden>Keine Events in dieser Kategorie.</p>`
        }),
        c.section({
          label: "groups-title",
          content: `${c.sectionHeader({ eyebrow: "Für Gruppen", title: "Feiern bei Hand und Werk", id: "groups-title" })}
    <ul class="stat-list">
      <li class="stat-list__item"><span class="stat-list__value">bis 30</span><span class="stat-list__label">Personen pro Event, Kindergeburtstage bis 25 Kinder</span></li>
      <li class="stat-list__item"><span class="stat-list__value">10 € p. P.</span><span class="stat-list__label">zzgl. Keramik, ein Getränk inklusive</span></li>
      <li class="stat-list__item"><span class="stat-list__value">exklusiv</span><span class="stat-list__label">Store auf Wunsch ganz für euch allein</span></li>
    </ul>`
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
    const bookUrl = `buchen.html?event=${e.slug}`;

    const hero = c.detailHero({
      crumbs: [{ label: "Events", url: "events.html" }, { label: e.title }],
      media: `<img src="${e.image}" alt="${c.esc(e.imageAlt)}" width="1024" height="683">`,
      badge: `<span class="chip ${e.category === "special" ? "chip--accent" : "chip--sand"}">${c.esc(e.categoryLabel)}</span>`,
      eyebrow: e.category === "special" ? "Special" : "Feiern & Anlässe",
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
        c.button({ label: "Buchen", url: bookUrl, variant: "primary", iconLeft: c.icon.calendar }),
        c.button({ label: "Frage stellen", url: "kontakt.html", variant: "outline" })
      ].join("")
    });

    const body = c.section({
      label: "event-about-title",
      content: `<div class="layout-aside">
      <div>
        ${c.sectionHeader({ eyebrow: "Details", title: "Darum geht’s", id: "event-about-title" })}
        <div class="prose">
          ${e.description.map((p) => `<p>${c.esc(p)}</p>`).join("\n          ")}
        </div>
      </div>
      <aside class="layout-aside__side" aria-label="Leistungen und Buchung">
        ${c.infoCard({ title: "Das ist inklusive", content: c.checkList(e.includes) })}
        ${c.infoCard({
          title: e.bookingType === "request" ? "Nur auf Anfrage" : "Direkt buchbar",
          iconName: "calendar",
          content: `<p>${
            e.bookingType === "request"
              ? "Schick uns deinen Wunschtermin – wir melden uns mit einer Bestätigung oder einem Alternativvorschlag."
              : "Wähle deinen Store und deinen Termin und sichere dir deinen Platz."
          }</p>
          ${c.button({ label: "Buchen", url: bookUrl, variant: "primary", size: "sm" })}`
        })}
      </aside>
    </div>`
    });

    const relatedSection = related.length
      ? c.section({
          label: "related-title",
          content: `${c.sectionHeader({
            eyebrow: "Das könnte dir auch gefallen",
            title: "Weitere Events",
            id: "related-title",
            action: `<a class="link-arrow" href="events.html">Alle Events</a>`
          })}
    <ul class="card-grid card-grid--3 card-grid--swipe">
      ${related.map((r) => `<li>${c.eventCardCompact(r)}</li>`).join("\n      ")}
    </ul>`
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
