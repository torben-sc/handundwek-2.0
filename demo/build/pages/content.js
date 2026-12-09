/* Inhaltsseiten – faq.html, gutscheine.html, galerie.html, kontakt.html, ueber-uns.html, impressum.html, datenschutz.html
   WordPress: normale Seiten aus Gutenberg-Patterns (siehe WORDPRESS-NOTES.md) */
const c = require("../components");

module.exports = ({ site, stores, faq }) => {
  const page = (file, opts) => ({ file, html: c.layout({ site, stores, ...opts }) });

  /* ---------------- FAQ & Ablauf ---------------- */
  const faqPage = page("faq.html", {
    title: "FAQ & Ablauf",
    active: "faq",
    description: "So funktioniert Keramikbemalen bei Hand und Werk – Ablauf, Preise und Antworten auf häufige Fragen, nach Store filterbar.",
    body: [
      c.pageHero({
        crumbs: [{ label: "FAQ & Ablauf" }],
        title: "FAQ &amp; Ablauf",
        intro: "Wie läuft ein Besuch ab, was kostet es und was solltest du wissen? Hier findest du alle Antworten – auf Wunsch gefiltert nach deinem Store."
      }),
      c.section({
        id: "ablauf",
        label: "process-title",
        content: `${c.sectionHeader({
          eyebrow: "So funktioniert’s",
          title: "In vier Schritten zu deinem Lieblingsstück",
          id: "process-title",
          action: c.button({ label: "Buchen", url: "buchen.html", variant: "primary", iconLeft: c.icon.calendar })
        })}
    ${c.steps(site.process, 4)}`
      }),
      c.section({
        id: "preise",
        label: "prices-title",
        content: `${c.sectionHeader({ eyebrow: "Preise", title: "Alles inklusive – du zahlst nur die Keramik", id: "prices-title" })}
    <ul class="stat-list">
      ${site.priceFacts.map((p) => `<li class="stat-list__item"><span class="stat-list__value">${c.esc(p.value)}</span><span class="stat-list__label">${c.esc(p.label)}</span></li>`).join("\n      ")}
    </ul>`
      }),
      c.section({
        id: "fragen",
        label: "faq-title",
        content: `${c.sectionHeader({ eyebrow: "FAQ", title: "Häufige Fragen", id: "faq-title" })}
    ${c.storeFilter(stores, "faq-groups", "Fragen nach Store filtern")}
    <div id="faq-groups">
      ${faq
        .map(
          (g) => `<div class="faq-group" data-filter-group>
        <h3 class="faq-group__title">${c.esc(g.category)}</h3>
        <ul class="faq-list">
          ${g.items.map(c.faqItem).join("\n          ")}
        </ul>
      </div>`
        )
        .join("\n      ")}
    </div>
    <p class="empty-state" id="faq-groups-empty" hidden>Für diesen Store gibt es noch keine Fragen.</p>`
      }),
      c.section({
        modifier: "flush-top",
        content: c.ctaBand({
          title: "Deine Frage ist nicht dabei?",
          text: "Schreib uns einfach – wir melden uns so schnell wie möglich.",
          actions: c.button({ label: "Kontakt aufnehmen", url: "kontakt.html", variant: "outline" })
        })
      })
    ].join("\n")
  });

  /* ---------------- Gutscheine ---------------- */
  const v = site.vouchers;
  const gutscheine = page("gutscheine.html", {
    title: "Gutscheine",
    active: "gutscheine",
    description: "Verschenke kreative Zeit: Gutscheine online oder vor Ort kaufen, einlösbar in allen Stores. Plus: unsere Stempelkarte.",
    body: [
      c.pageHero({
        crumbs: [{ label: "Gutscheine" }],
        title: "Gutscheine",
        intro: "Verschenke kreative Zeit – online oder vor Ort, einlösbar in all unseren Stores."
      }),
      c.section({
        label: "voucher-title",
        content: `<div class="teaser">
      <div class="teaser__media"><img class="teaser__image teaser__image--contain" src="assets/images/gutschein.png" alt="Hand und Werk Geschenkgutschein in zwei Händen" width="1024" height="512"></div>
      <div>
        <span class="eyebrow">Geschenkidee</span>
        <h2 class="teaser__title" id="voucher-title">Verschenke kreative Zeit!</h2>
        <p class="teaser__text">${c.esc(v.intro)}</p>
        <div class="btn-group">
          ${c.button({ label: "Gutschein online kaufen", url: v.shopUrl, variant: "primary", attrs: `target="_blank" rel="noopener"` })}
        </div>
      </div>
    </div>`
      }),
      c.section({
        label: "voucher-options-title",
        content: `${c.sectionHeader({ eyebrow: "Zwei Wege", title: "Online oder auf Papier", id: "voucher-options-title" })}
    <ul class="info-grid">
      ${v.options
        .map(
          (o) => `<li>${c.infoCard({
            title: o.title,
            content: `<p>${c.esc(o.text)}</p>`
          })}</li>`
        )
        .join("\n      ")}
    </ul>`
      }),
      c.section({
        id: "stempelkarte",
        label: "stamp-title",
        content: `<div class="teaser teaser--reverse">
      <div class="teaser__media"><img class="teaser__image teaser__image--contain" src="assets/images/stempelkarte.png" alt="Hand und Werk Stempelkarte mit zehn Feldern" loading="lazy"></div>
      <div>
        <span class="eyebrow">Stempelkarte</span>
        <h2 class="teaser__title" id="stamp-title">10 Stempel = 1 Teil gratis</h2>
        <p class="teaser__text">${c.esc(v.stampCard)}</p>
      </div>
    </div>`
      }),
      c.section({
        label: "voucher-faq-title",
        content: `${c.sectionHeader({ eyebrow: "FAQ", title: "Fragen zu Gutscheinen", id: "voucher-faq-title", action: `<a class="link-arrow" href="faq.html">Alle Fragen</a>` })}
    <ul class="faq-list">
      ${v.faq.map(c.faqItem).join("\n      ")}
    </ul>`
      })
    ].join("\n")
  });

  /* ---------------- Galerie ---------------- */
  const instagram = site.social.find((s) => s.network === "instagram");
  const galerie = page("galerie.html", {
    title: "Galerie",
    active: "galerie",
    description: "Eindrücke aus unseren Stores: bemalte Keramik, Workshops und kreative Momente.",
    body: [
      c.pageHero({
        crumbs: [{ label: "Galerie" }],
        title: "Einfach kreativ werden.",
        intro: "Stöbere durch unsere schönsten Eindrücke. Hier bekommst du einen Vorgeschmack darauf, was du bei uns erschaffen kannst."
      }),
      c.section({
        label: "gallery-title",
        content: `<h2 class="visually-hidden" id="gallery-title">Bilder</h2>
    <ul class="gallery-grid">
      ${site.gallery.map((g) => `<li class="gallery-grid__item"><img src="${g.src}" alt="${c.esc(g.alt)}" loading="lazy"></li>`).join("\n      ")}
    </ul>`
      }),
      c.section({
        modifier: "flush-top",
        content: c.ctaBand({
          title: "Lust bekommen?",
          text: "Mehr Eindrücke findest du auf Instagram – oder du gestaltest gleich dein eigenes Stück.",
          actions: [
            c.button({ label: "Buchen", url: "buchen.html", variant: "primary" }),
            instagram ? c.button({ label: "Instagram", url: instagram.url, variant: "outline", attrs: `target="_blank" rel="noopener"` }) : ""
          ].join("")
        })
      })
    ].join("\n")
  });

  /* ---------------- Kontakt ---------------- */
  const contactLine = (iconName, html) => `<p class="contact-list__line">${c.icon[iconName]}<span>${html}</span></p>`;
  const kontakt = page("kontakt.html", {
    title: "Kontakt",
    active: "kontakt",
    description: "Kontakt zu Hand und Werk – Formular und Kontaktdaten aller Stores.",
    body: [
      c.pageHero({
        crumbs: [{ label: "Kontakt" }],
        title: "Hast du noch Fragen?",
        intro: "Schreib uns ganz unkompliziert über das Formular. Wir melden uns so schnell wie möglich bei dir und helfen dir gerne weiter."
      }),
      c.section({
        label: "contact-form-title",
        content: `<div class="layout-aside">
      <form class="form" data-demo novalidate>
        <h2 class="visually-hidden" id="contact-form-title">Kontaktformular</h2>
        <div class="form__grid">
          ${c.field({
            label: "Store",
            name: "store",
            type: "select",
            full: true,
            options: [{ value: "", label: "Allgemeine Anfrage" }, ...stores.map((s) => ({ value: s.slug, label: s.name }))]
          })}
          ${c.field({ label: "Name", name: "name", required: true, attrs: `autocomplete="name"` })}
          ${c.field({ label: "E-Mail", name: "email", type: "email", required: true, attrs: `autocomplete="email"` })}
          ${c.field({ label: "Betreff", name: "subject", full: true })}
          ${c.field({ label: "Nachricht", name: "message", type: "textarea", full: true, required: true })}
        </div>
        ${c.privacyCheckbox()}
        <div class="form__actions">
          <button class="btn btn--primary btn--lg" type="submit">Nachricht senden</button>
        </div>
        ${c.demoNote("Danke für deine Nachricht! Das ist eine Demo – es wurde nichts gesendet.")}
      </form>

      <aside class="layout-aside__side" aria-label="Kontaktdaten der Stores">
        <ul class="contact-list">
          ${stores
            .map(
              (s) => `<li class="contact-list__item">
            <h3 class="contact-list__title">${c.esc(s.name)}</h3>
            <address>${c.addressLine(s)}</address>
            ${contactLine("mail", s.email.startsWith("[") ? `<span class="chip chip--placeholder">E-Mail folgt</span>` : `<a href="mailto:${s.email}">${c.esc(s.email)}</a>`)}
            ${contactLine("phone", s.phone ? c.esc(s.phone) : `<span class="chip chip--placeholder">Telefonnummer folgt</span>`)}
            <a class="link-arrow" href="store-${s.slug}.html">Zum Store</a>
          </li>`
            )
            .join("\n          ")}
        </ul>
      </aside>
    </div>`
      })
    ].join("\n")
  });

  /* ---------------- Über uns ---------------- */
  const a = site.about;
  const ueberUns = page("ueber-uns.html", {
    title: "Über uns",
    active: "ueber-uns",
    description: site.aboutShort,
    body: [
      c.pageHero({ crumbs: [{ label: "Über uns" }], title: "Über uns", intro: c.esc(site.aboutShort) }),
      c.section({
        label: "letter-title",
        content: `<div class="teaser">
      <div class="teaser__media"><img class="teaser__image" src="${a.image}" alt="${c.esc(a.imageAlt)}" width="1400" height="933"></div>
      <div class="letter">
        <h2 class="teaser__title" id="letter-title">${c.esc(a.title)}</h2>
        ${a.paragraphs.map((p) => `<p>${c.esc(p)}</p>`).join("\n        ")}
        <p class="letter__signature">${c.esc(a.signature)}</p>
      </div>
    </div>`
      }),
      c.section({
        label: "values-title",
        content: `${c.sectionHeader({ eyebrow: "Wofür wir stehen", title: "Ein kreatives Wohnzimmer", id: "values-title" })}
    <ul class="info-grid">
      ${a.values.map((val) => `<li>${c.infoCard({ title: val.title, content: `<p>${c.esc(val.text)}</p>` })}</li>`).join("\n      ")}
    </ul>`
      }),
      c.section({
        modifier: "flush-top",
        content: c.ctaBand({
          title: "Komm vorbei!",
          text: "Vier Stores, ein Gefühl – such dir deinen aus.",
          actions: [
            c.button({ label: "Stores ansehen", url: "stores.html", variant: "outline" }),
            c.button({ label: "Buchen", url: "buchen.html", variant: "primary" })
          ].join("")
        })
      })
    ].join("\n")
  });

  /* ---------------- Rechtliches (Platzhalter) ---------------- */
  const legal = (file, title, headings) =>
    page(file, {
      title,
      active: "",
      description: `${title} – Hand und Werk`,
      body: [
        c.pageHero({ crumbs: [{ label: title }], title }),
        c.section({
          content: `<div class="placeholder-block">
      ${c.notice("<strong>Platzhalter:</strong> Der rechtliche Text wird aus der bestehenden Website übernommen bzw. vom Kunden geliefert.")}
      ${headings.map((h) => `<h2>${c.esc(h)}</h2>\n      <p>[Text folgt]</p>`).join("\n      ")}
    </div>`
        })
      ].join("\n")
    });

  return [
    faqPage,
    gutscheine,
    galerie,
    kontakt,
    ueberUns,
    legal("impressum.html", "Impressum", ["Angaben gemäß § 5 DDG", "Kontakt", "Verantwortlich für den Inhalt", "Streitschlichtung"]),
    legal("datenschutz.html", "Datenschutz", ["Verantwortliche Stelle", "Erhebung und Verarbeitung von Daten", "Cookies", "Kontaktformular und Buchung", "Deine Rechte"])
  ];
};
