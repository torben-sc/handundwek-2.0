/* ==========================================================================
   Hand und Werk – Prototyp-JS (Vanilla, ohne Abhängigkeiten)
   Module: Header, Burger, Dropdown, Accordion, Slider, Filter, Demo-Formulare,
           Store-Vorauswahl, "heute"-Markierung in Öffnungszeiten
   ========================================================================== */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  /* ---- Sticky Header: Schatten beim Scrollen ---- */
  const header = $("[data-header]");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Burger / Mobile-Menü ---- */
  const burger = $(".burger");
  const mobileMenu = $("#mobile-menu");
  if (burger && mobileMenu) {
    const setOpen = (open) => {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
      if (open) {
        const bottom = header.getBoundingClientRect().bottom;
        mobileMenu.style.setProperty("--mobile-menu-top", bottom + "px");
      }
      mobileMenu.hidden = !open;
      document.body.classList.toggle("menu-open", open);
    };
    burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileMenu.hidden) { setOpen(false); burger.focus(); }
    });
    window.addEventListener("resize", () => { if (window.innerWidth >= 1100) setOpen(false); });
  }

  /* ---- Dropdown (Stores) – Klick, Tastatur, Hover ---- */
  $$("[data-dropdown]").forEach((item) => {
    const trigger = $("button", item);
    let closeTimer;
    const setOpen = (open) => {
      item.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
    };
    trigger.addEventListener("click", (e) => {
      // Maus auf Hover-Geräten: Hover hat schon geöffnet → offen lassen. Tastatur/Touch: umschalten.
      const mouseOnHoverDevice = e.detail > 0 && matchMedia("(hover: hover)").matches;
      setOpen(mouseOnHoverDevice ? true : !item.classList.contains("is-open"));
    });
    item.addEventListener("mouseenter", () => { if (matchMedia("(hover: hover)").matches) { clearTimeout(closeTimer); setOpen(true); } });
    item.addEventListener("mouseleave", () => { if (matchMedia("(hover: hover)").matches) closeTimer = setTimeout(() => setOpen(false), 150); });
    item.addEventListener("keydown", (e) => { if (e.key === "Escape") { setOpen(false); trigger.focus(); } });
    item.addEventListener("focusout", (e) => { if (!item.contains(e.relatedTarget)) setOpen(false); });
    document.addEventListener("click", (e) => { if (!item.contains(e.target)) setOpen(false); });
  });

  /* ---- Accordion (FAQ) ---- */
  $$(".faq-item__toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      document.getElementById(btn.getAttribute("aria-controls")).hidden = open;
    });
  });

  /* ---- Slider (Galerie) ---- */
  const sliderStep = (track) => {
    const slide = track.querySelector("li");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return slide ? slide.getBoundingClientRect().width + gap : track.clientWidth;
  };
  $$("[data-slider-prev], [data-slider-next]").forEach((btn) => {
    const track = document.getElementById(btn.dataset.sliderPrev || btn.dataset.sliderNext);
    if (!track) return;
    const dir = btn.hasAttribute("data-slider-next") ? 1 : -1;
    btn.addEventListener("click", () => track.scrollBy({ left: dir * sliderStep(track), behavior: "smooth" }));
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      btn.disabled = dir < 0 ? track.scrollLeft <= 2 : track.scrollLeft >= max;
    };
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });
  $$(".gallery-slider__track").forEach((track) => {
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); track.scrollBy({ left: sliderStep(track), behavior: "smooth" }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); track.scrollBy({ left: -sliderStep(track), behavior: "smooth" }); }
    });
  });

  /* ---- Filter nach Standort (FAQ, Events) ----
     <div data-filter="faq-list"> mit Buttons [data-filter-value]; Ziel-Elemente tragen data-stores="soest menden alle" */
  $$("[data-filter]").forEach((group) => {
    const target = document.getElementById(group.dataset.filter);
    if (!target) return;
    const buttons = $$("[data-filter-value]", group);
    const empty = document.getElementById(group.dataset.filter + "-empty");
    const apply = (value) => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filterValue === value)));
      let visible = 0;
      $$("[data-stores]", target).forEach((el) => {
        const stores = el.dataset.stores.split(" ");
        const show = value === "alle" || stores.includes(value) || stores.includes("alle");
        el.hidden = !show;
        // Kartenraster: das <li> um die Karte ausblenden
        if (el.parentElement.tagName === "LI" && el.parentElement.parentElement === target) el.parentElement.hidden = !show;
        if (show) visible++;
      });
      if (empty) empty.hidden = visible > 0;
    };
    buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.filterValue)));
    const preset = new URLSearchParams(location.search).get("store");
    apply(preset && buttons.some((b) => b.dataset.filterValue === preset) ? preset : "alle");
  });

  /* ---- Store-Vorauswahl über ?store=… (Reservieren, Kontakt) ---- */
  const storeParam = new URLSearchParams(location.search).get("store");
  if (storeParam) {
    const radio = $(`input[name="store"][value="${CSS.escape(storeParam)}"]`);
    if (radio) radio.checked = true;
    const select = $(`select[name="store"]`);
    if (select && $(`option[value="${CSS.escape(storeParam)}"]`, select)) select.value = storeParam;
  }
  // Ausgewählten Store in der Buchungsmaske anzeigen
  const storeLabel = $("[data-selected-store]");
  const syncStore = () => {
    const checked = $(`input[name="store"]:checked`);
    if (storeLabel) storeLabel.textContent = checked ? checked.dataset.label : "noch kein Store gewählt";
  };
  $$(`input[name="store"]`).forEach((r) => r.addEventListener("change", syncStore));
  syncStore();

  /* ---- Demo-Formulare: kein Versand, nur Hinweis ---- */
  $$("form[data-demo]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = $("[data-demo-note]", form) || $("[data-demo-note]");
      if (note) { note.hidden = false; note.focus(); }
    });
  });

  /* ---- Öffnungszeiten: heutigen Tag hervorheben ---- */
  const today = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"][new Date().getDay()];
  $$(`[data-hours] dt[data-day="${today}"]`).forEach((dt) => dt.classList.add("is-today"));

  /* ---- Kompakte Storekachel: "Heute …"-Zeile aus der Öffnungszeiten-Liste ableiten ---- */
  $$("[data-today-hours]").forEach((label) => {
    const list = label.closest("details")?.querySelector("[data-hours]");
    const dt = list && $(`dt[data-day="${today}"]`, list);
    const text = dt ? dt.nextElementSibling.textContent.trim() : "";
    if (!dt || /geschlossen/i.test(text)) {
      label.textContent = "Heute geschlossen";
      label.classList.add("is-closed");
    } else if (text.includes("[")) {
      label.textContent = "Heute: Zeiten folgen";
    } else {
      const times = text.match(/\d{1,2}:\d{2}/g) || [];
      label.textContent = times.length >= 2 ? `Heute ${times[0]}–${times[times.length - 1]}` : `Heute ${text}`;
    }
  });
})();

/* ---- Hero-Slider: Bilder blenden automatisch durch, anhaltbar (WCAG 2.2.2) ---- */
(() => {
  const stage = document.querySelector("[data-hero-slider]");
  if (!stage) return;
  const slides = [...stage.querySelectorAll(".hero__slide")];
  const pause = stage.querySelector("[data-hero-pause]");
  if (slides.length < 2) { if (pause) pause.hidden = true; return; }
  let i = 0, timer = null;
  // alle Bilder vorab laden, damit beim Wechsel nichts nachlädt
  slides.forEach((s) => { const img = s.querySelector("img"); if (img) img.loading = "eager"; });
  const show = (n) => {
    slides.forEach((s) => s.classList.remove("is-prev"));
    slides[i].classList.add("is-prev");
    slides[i].classList.remove("is-active");
    i = (n + slides.length) % slides.length;
    slides[i].classList.add("is-active");
  };
  const start = () => { timer = setInterval(() => show(i + 1), 5000); pause.setAttribute("aria-pressed", "false"); pause.setAttribute("aria-label", "Bildwechsel anhalten"); };
  const stop = () => { clearInterval(timer); timer = null; pause.setAttribute("aria-pressed", "true"); pause.setAttribute("aria-label", "Bildwechsel fortsetzen"); };
  pause.addEventListener("click", () => (timer ? stop() : start()));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) stop(); else start();
})();
