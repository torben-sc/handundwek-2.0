/* Specials – specials.html
   Kurzfristige Aktionen (z. B. Weihnachtskugel-Workshop): nur Kacheln, keine eigenen Seiten.
   Der Button "Buchen" führt direkt zum RequestHub-Formular des Specials.
   WordPress: Seite /specials/ mit Abfrage-Loop über Beiträge der Kategorie "Specials" (siehe WORDPRESS-NOTES.md). */
const c = require("../components");

module.exports = ({ site, stores, specials }) => ({
  file: "specials.html",
  html: c.layout({
    site,
    stores,
    title: "Specials",
    active: "specials",
    description: "Aktuelle Specials und Workshops bei Hand und Werk, nur für kurze Zeit.",
    body: [
      c.pageHero({
        crumbs: [{ label: "Specials" }],
        title: "Specials",
        intro: "Workshops und Aktionen, die es nur für kurze Zeit gibt. Schnell sein lohnt sich, die Plätze sind begrenzt."
      }),
      c.section({
        label: "specials-list-title",
        content: `<h2 class="visually-hidden" id="specials-list-title">Aktuelle Specials</h2>
    ${c.specialGrid(specials, stores)}`
      }),
      c.section({
        modifier: "flush-top",
        content: c.ctaBand({
          title: "Lieber mit der ganzen Gruppe?",
          text: "Geburtstag, JGA oder Teamevent: Unsere Events kannst du das ganze Jahr buchen.",
          actions: c.button({ label: "Events ansehen", url: "events.html", variant: "outline" })
        })
      })
    ].join("\n")
  })
});
