/* Automatisch kopiert aus demo/ durch build/sync-theme.js – hier nicht bearbeiten. */
/* ==========================================================================
   Hand und Werk – Prototyp-JS (Vanilla, ohne Abhängigkeiten)

   Alle Hooks sind CSS-Klassen (js-…, filter-…), damit dieselbe Datei in WordPress
   funktioniert: Dort setzt man die Klassen im Block-Editor unter
   "Erweitert → Zusätzliche CSS-Klasse(n)". Keine data-Attribute nötig.

   Module:
   - Header (nur Demo; in WordPress übernimmt der Navigation-Block Menü + Dropdown)
   - Hero-Slider            .js-hero-slider  (Bilder: .hero__slide)
   - Filter                 .js-filter + .js-filter-items / .js-filter-item / .filter-<wert>
   - Öffnungszeiten heute   .js-hours (Tabelle), .js-today-hours (Details-Block)
   - Store-Vorauswahl       ?store=… in select[name="store"] (Kontaktformular)
   - Buchen-Menü            .js-booking-menu (Details-Block)
   - Demo-Formular          .js-demo-form (nur Prototyp, ahmt Contact Form 7 nach)
   ========================================================================== */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const params = new URLSearchParams(location.search);
  const slugify = (t) =>
    t.trim().toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  /* ---- Header (Demo): Schatten beim Scrollen, Burger, Dropdown ---- */
  const header = $(".js-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const burger = $(".burger");
  const mobileMenu = $("#mobile-menu");
  if (burger && mobileMenu && header) {
    const setOpen = (open) => {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
      if (open) mobileMenu.style.setProperty("--mobile-menu-top", header.getBoundingClientRect().bottom + "px");
      mobileMenu.hidden = !open;
      document.body.classList.toggle("menu-open", open);
    };
    burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileMenu.hidden) { setOpen(false); burger.focus(); }
    });
    window.addEventListener("resize", () => { if (window.innerWidth >= 1100) setOpen(false); });
  }

  $$(".js-dropdown").forEach((item) => {
    const trigger = $("button", item);
    let closeTimer;
    const hover = () => matchMedia("(hover: hover)").matches;
    const setOpen = (open) => {
      item.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
    };
    trigger.addEventListener("click", (e) => setOpen(e.detail > 0 && hover() ? true : !item.classList.contains("is-open")));
    item.addEventListener("mouseenter", () => { if (hover()) { clearTimeout(closeTimer); setOpen(true); } });
    item.addEventListener("mouseleave", () => { if (hover()) closeTimer = setTimeout(() => setOpen(false), 150); });
    item.addEventListener("keydown", (e) => { if (e.key === "Escape") { setOpen(false); trigger.focus(); } });
    item.addEventListener("focusout", (e) => { if (!item.contains(e.relatedTarget)) setOpen(false); });
    document.addEventListener("click", (e) => { if (!item.contains(e.target)) setOpen(false); });
  });

  /* ---- Hero-Slider: Bilder blenden automatisch durch, anhaltbar (WCAG 2.2.2) ---- */
  $$(".js-hero-slider").forEach((stage) => {
    const slides = $$(".hero__slide", stage);
    if (!slides.length) return;
    let i = 0, timer = null;
    slides[0].classList.add("is-active");
    if (slides.length < 2) return;
    // alle Bilder vorab laden, damit beim Wechsel nichts nachlädt
    slides.forEach((s) => { const img = $("img", s); if (img) img.loading = "eager"; });
    const pause = document.createElement("button");
    pause.type = "button";
    pause.className = "hero__pause";
    pause.innerHTML = '<span class="hero__pause-icon" aria-hidden="true"></span>';
    stage.append(pause);
    const show = (n) => {
      slides.forEach((s) => s.classList.remove("is-prev"));
      slides[i].classList.add("is-prev");
      slides[i].classList.remove("is-active");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("is-active");
    };
    const set = (running) => {
      pause.setAttribute("aria-pressed", String(!running));
      pause.setAttribute("aria-label", running ? "Bildwechsel anhalten" : "Bildwechsel fortsetzen");
    };
    const start = () => { timer = setInterval(() => show(i + 1), 5000); set(true); };
    const stop = () => { clearInterval(timer); timer = null; set(false); };
    pause.addEventListener("click", () => (timer ? stop() : start()));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) stop(); else start();
  });

  /* ---- Filter (FAQ nach Store, Events nach Art) ----
     Leiste:   .js-filter mit <button value="…">
     Inhalte:  nächstes .js-filter-items im selben Abschnitt; darin .js-filter-item mit Klassen filter-<wert>
               (filter-alle = immer sichtbar). Gruppen .js-filter-group verschwinden, wenn leer.
     Leer:     .js-filter-empty wird nur bei 0 Treffern gezeigt.
     URL:      ?store=… oder ?category=… wählt einen passenden Button vor. */
  $$(".js-filter").forEach((bar) => {
    const scope = bar.closest("section") || bar.parentElement;
    const target = $(".js-filter-items", scope);
    if (!target) return;
    const buttons = $$("button[value]", bar);
    const empty = $(".js-filter-empty", scope);
    const apply = (value) => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.value === value)));
      let visible = 0;
      $$(".js-filter-item", target).forEach((el) => {
        const show = value === "alle" || el.classList.contains(`filter-${value}`) || el.classList.contains("filter-alle");
        el.hidden = !show;
        if (show) visible++;
      });
      $$(".js-filter-group", target).forEach((g) => { g.hidden = !$$(".js-filter-item", g).some((el) => !el.hidden); });
      if (empty) empty.classList.toggle("is-visible", visible === 0);
    };
    buttons.forEach((b) => b.addEventListener("click", () => apply(b.value)));
    const preset = [params.get("store"), params.get("category")].find((v) => v && buttons.some((b) => b.value === v));
    apply(preset || "alle");
  });

  /* ---- Öffnungszeiten: heutigen Tag markieren (Tabellen-Block, erste Spalte = Tag) ---- */
  const today = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"][new Date().getDay()];
  const todayRow = (table) => $$("tr", table).find((tr) => tr.cells[0] && tr.cells[0].textContent.trim().slice(0, 2) === today);
  $$(".js-hours").forEach((table) => {
    $$("tr", table).forEach((tr) => { if (/geschlossen/i.test(tr.textContent)) tr.classList.add("is-closed"); });
    const row = todayRow(table);
    if (row) row.classList.add("is-today");
  });

  // Details-Block "Öffnungszeiten" in der kompakten Storekachel: Zusammenfassung = "Heute …"
  $$(".js-today-hours").forEach((details) => {
    const summary = $("summary", details);
    const table = $(".js-hours", details);
    if (!summary || !table) return;
    const row = todayRow(table);
    const text = row ? row.cells[1].textContent.trim() : "";
    const times = text.match(/\d{1,2}:\d{2}/g) || [];
    let label;
    if (!row || /geschlossen/i.test(text)) { label = "Heute geschlossen"; details.classList.add("is-closed"); }
    else if (text.includes("[")) label = "Heute: Zeiten folgen";
    else label = times.length >= 2 ? `Heute ${times[0]}–${times[times.length - 1]}` : `Heute ${text}`;
    summary.textContent = label;
  });

  // In Kachelreihen: Aufklappen verschiebt die Nachbarkacheln nicht. Vor dem Öffnen behalten alle
  // Kacheln der Reihe ihre Höhe (sonst schrumpfen sie durch align-items: start, Links rutschen hoch).
  $$(".card-grid .js-today-hours").forEach((details) => {
    const grid = details.closest(".card-grid");
    const summary = $("summary", details);
    if (!grid || !summary) return;
    summary.addEventListener("click", () => {
      Array.from(grid.children).forEach((card) => { if (!card.style.minHeight) card.style.minHeight = card.offsetHeight + "px"; });
    });
    details.addEventListener("toggle", () => {
      if (!$("details[open]", grid)) Array.from(grid.children).forEach((card) => { card.style.minHeight = ""; });
    });
  });

  /* ---- Store-Vorauswahl über ?store=… (Kontaktformular; Optionswerte sind Namen wie "Store Soest") ---- */
  const storeParam = params.get("store");
  if (storeParam) {
    $$('select[name="store"]').forEach((select) => {
      const match = Array.from(select.options).find((o) => {
        const v = slugify(o.value || o.textContent);
        return v === storeParam || v.endsWith("-" + storeParam);
      });
      if (match) select.value = match.value;
    });
  }

  /* ---- Buchen-Menü (Details-Block .js-booking-menu): nur eins offen, Klick daneben oder Esc schließt ---- */
  const bookingMenus = $$(".js-booking-menu");
  bookingMenus.forEach((menu) =>
    menu.addEventListener("toggle", () => {
      if (menu.open) bookingMenus.forEach((other) => { if (other !== menu) other.open = false; });
    })
  );
  document.addEventListener("click", (e) => {
    bookingMenus.forEach((menu) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    bookingMenus.forEach((menu) => {
      if (menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
    });
  });

  /* ---- Demo-Formular (nur Prototyp): verhält sich optisch wie Contact Form 7, sendet aber nichts ---- */
  $$("form.js-demo-form").forEach((form) => {
    const output = $(".wpcf7-response-output", form);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      $$(".wpcf7-not-valid-tip", form).forEach((t) => t.remove());
      let valid = true;
      $$(".wpcf7-form-control-wrap", form).forEach((wrap) => {
        const control = $("input, select, textarea", wrap);
        const required = control.getAttribute("aria-required") === "true" || control.type === "checkbox";
        const empty = control.type === "checkbox" ? !control.checked : !control.value.trim();
        const badEmail = control.type === "email" && control.value && !/^\S+@\S+\.\S+$/.test(control.value);
        const invalid = (required && empty) || badEmail;
        control.classList.toggle("wpcf7-not-valid", invalid);
        control.setAttribute("aria-invalid", String(invalid));
        if (invalid) {
          valid = false;
          const tip = document.createElement("span");
          tip.className = "wpcf7-not-valid-tip";
          tip.textContent = control.type === "checkbox" ? "Bitte bestätige die Datenschutzerklärung." : badEmail ? "Die E-Mail-Adresse scheint ungültig zu sein." : "Bitte fülle dieses Feld aus.";
          wrap.append(tip);
        }
      });
      form.classList.toggle("invalid", !valid);
      form.classList.toggle("sent", valid);
      output.textContent = valid
        ? "Danke für deine Nachricht! (Demo: Es wurde nichts gesendet.)"
        : "Ein oder mehrere Felder sind fehlerhaft. Bitte überprüfe sie und versuche es erneut.";
      output.removeAttribute("aria-hidden");
      if (valid) form.reset();
    });
  });
})();
