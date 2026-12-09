/* Stores – stores.html (Übersicht) + store-{slug}.html (ein Template für alle vier Stores)
   WordPress: Archiv + Single-Template des Custom Post Types "Store" (siehe WORDPRESS-NOTES.md) */
const c = require("../components");

module.exports = ({ site, stores, events, faq }) => {
  /* ---------------- Übersicht ---------------- */
  const overview = {
    file: "stores.html",
    html: c.layout({
      site,
      stores,
      title: "Unsere Stores",
      active: "stores",
      description: "Hand und Werk in Soest, Menden, Dortmund und Bad Sassendorf – Adressen, Öffnungszeiten und Buchung.",
      body: [
        c.pageHero({
          crumbs: [{ label: "Stores" }],
          title: "Unsere Stores",
          intro: "Vier Stores, ein Gefühl: Such dir einen Ort aus, komm spontan vorbei oder buche kostenlos deinen Platz."
        }),
        c.section({
          label: "stores-list-title",
          content: `<h2 class="visually-hidden" id="stores-list-title">Alle Stores</h2>
    <ul class="card-grid card-grid--2">
      ${stores.map((s) => `<li>${c.storeCard(s)}</li>`).join("\n      ")}
    </ul>`
        }),
        c.section({
          modifier: "flush-top",
          content: c.ctaBand({
            title: "Mit einer Gruppe kommen?",
            text: "Ab sieben Personen, für Geburtstage, JGA oder Teams buchst du am besten ein Event.",
            actions: c.button({ label: "Events ansehen", url: "events.html", variant: "outline" })
          })
        })
      ].join("\n")
    })
  };

  /* ---------------- Detailseiten ---------------- */
  const detail = (store) => {
    const storeEvents = events.filter((e) => e.stores.includes(store.slug));
    const kurgaeste = events.find((e) => e.slug === "kurgaeste-special");
    const ph = (v, fallback) => (v ? v : `<span class="chip chip--placeholder">${fallback}</span>`);
    const email = store.email.startsWith("[") ? ph("", "E-Mail folgt") : `<a href="mailto:${store.email}">${c.esc(store.email)}</a>`;
    const phone = store.phone ? `<a href="tel:${store.phone.replace(/\s/g, "")}">${c.esc(store.phone)}</a>` : ph("", "Telefonnummer folgt");

    // FAQ-Teaser: zuerst storespezifische Fragen, dann allgemeine
    const all = faq.flatMap((g) => g.items);
    const specific = all.filter((i) => i.stores.includes(store.slug));
    const general = all.filter((i) => i.stores.includes("alle"));
    const faqTeaser = [...specific, ...general].slice(0, 4);

    const hero = c.detailHero({
      crumbs: [{ label: "Stores", url: "stores.html" }, { label: store.city }],
      media: c.storeImage(store, "", "eager"),
      badge: store.isPlaceholder
        ? `<span class="chip chip--placeholder">Inhalte folgen</span>`
        : store.hasKurgaesteSpecial
        ? `<span class="chip chip--accent">Kurgäste-Special</span>`
        : "",
      eyebrow: "Store",
      title: c.esc(store.name),
      intro: c.esc(store.shortInfo),
      facts: [
        { label: "Adresse", value: c.addressLine(store) },
        { label: "E-Mail", value: email },
        { label: "Telefon", value: phone }
      ],
      actions: [
        c.button({ label: "Buchen", url: `buchen.html?store=${store.slug}`, variant: "primary", iconLeft: c.icon.calendar }),
        store.mapsUrl ? c.button({ label: "Route planen", url: store.mapsUrl, variant: "outline", attrs: `target="_blank" rel="noopener"` }) : ""
      ].join("")
    });

    const info = c.section({
      label: "info-title",
      content: `<div class="layout-aside">
      <div>
        ${c.sectionHeader({ eyebrow: "Über den Store", title: "Gut zu wissen", id: "info-title" })}
        <div class="prose"><p>${c.esc(store.description)}</p></div>
        <ul class="chip-list chip-list--spaced" aria-label="Besonderheiten">
          ${store.features.map((f) => `<li class="chip">${c.esc(f)}</li>`).join("")}
        </ul>
        <ul class="info-grid">
          <li>${c.infoCard({
            title: "Anfahrt & Parken",
            iconName: "pin",
            content: `<div class="map-placeholder">${c.placeholderImg("Karte (Google Maps) – Platzhalter")}</div>
            <p>${c.esc(store.parking)}</p>
            ${store.mapsUrl ? `<a class="link-arrow" href="${store.mapsUrl}" target="_blank" rel="noopener">In Google Maps öffnen</a>` : ""}`
          })}</li>
          <li>${c.infoCard({ title: "Barrierefreiheit", content: `<p>${c.esc(store.accessibility)}</p>` })}</li>
        </ul>
      </div>
      <aside class="layout-aside__side" aria-label="Öffnungszeiten und Kontakt">
        ${c.infoCard({
          title: "Öffnungszeiten",
          iconName: "clock",
          content: c.openingHours(store, "table"),
          note: c.esc(store.hoursNote)
        })}
        ${c.infoCard({
          title: "Kontakt",
          iconName: "mail",
          content: `<address>${c.esc(store.address.street)}<br>${c.esc(store.address.zip)} ${c.esc(store.address.city)}</address>
          <p>${email}<br>${phone}</p>`
        })}
      </aside>
    </div>`
    });

    // Nur Bad Sassendorf: hervorgehobenes Kurgäste-Special
    const kurgaesteSection =
      store.hasKurgaesteSpecial && kurgaeste
        ? c.section({
            id: "kurgaeste-special",
            modifier: "flush-top",
            label: "kurgaeste-title",
            content: `<div class="highlight">
      <img class="highlight__image" src="${kurgaeste.image}" alt="${c.esc(kurgaeste.imageAlt)}" loading="lazy">
      <div>
        <span class="chip chip--accent">Nur in Bad Sassendorf</span>
        <h2 class="highlight__title" id="kurgaeste-title">Kurgäste-Special</h2>
        <p>${c.esc(kurgaeste.description[0])} ${c.esc(kurgaeste.description[1])}</p>
        ${c.factList([
          { label: "Wann", value: c.esc(kurgaeste.dates) },
          { label: "Preis", value: `${c.esc(kurgaeste.price)} <span class="field__help">(${c.esc(kurgaeste.priceNote)})</span>` }
        ])}
        <div class="btn-group">
          ${c.button({ label: "Buchen", url: `buchen.html?event=${kurgaeste.slug}`, variant: "primary" })}
          ${c.button({ label: "Mehr erfahren", url: `event-${kurgaeste.slug}.html`, variant: "outline" })}
        </div>
      </div>
    </div>`
          })
        : "";

    const eventsSection = c.section({
      label: "store-events-title",
      content: `${c.sectionHeader({
        eyebrow: "Events & Specials",
        title: `Das gibt’s in ${c.esc(store.city)}`,
        id: "store-events-title",
        action: `<a class="link-arrow" href="events.html">Alle Events</a>`
      })}
    ${
      storeEvents.length
        ? `<ul class="card-grid card-grid--3 card-grid--swipe">
      ${storeEvents.slice(0, 6).map((e) => `<li>${c.eventCardCompact(e)}</li>`).join("\n      ")}
    </ul>`
        : `<p class="empty-state">Für diesen Store sind noch keine Events hinterlegt. <a href="events.html">Alle Events ansehen</a></p>`
    }`
    });

    const faqSection = c.section({
      label: "store-faq-title",
      content: `${c.sectionHeader({
        eyebrow: "FAQ",
        title: `Häufige Fragen zu ${c.esc(store.city)}`,
        id: "store-faq-title",
        action: c.button({ label: "Alle Fragen", url: `faq.html?store=${store.slug}#fragen`, variant: "outline" })
      })}
    <ul class="faq-list">
      ${faqTeaser.map(c.faqItem).join("\n      ")}
    </ul>`
    });

    const cta = c.section({
      modifier: "flush-top",
      content: c.ctaBand({
        title: `Keramik bemalen in ${store.city}`,
        text: "Die Buchung ist kostenlos. Du zahlst nur die Keramik, die du bemalst.",
        actions: c.button({ label: "Buchen", url: `buchen.html?store=${store.slug}`, variant: "primary", iconLeft: c.icon.calendar })
      })
    });

    return {
      file: `store-${store.slug}.html`,
      html: c.layout({
        site,
        stores,
        title: store.name,
        active: "stores",
        description: `${store.name}: Adresse, Öffnungszeiten, Anfahrt und Buchung.`,
        body: [hero, info, kurgaesteSection, eventsSection, faqSection, cta].filter(Boolean).join("\n")
      })
    };
  };

  return [overview, ...stores.map(detail)];
};
