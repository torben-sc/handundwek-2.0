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

  /* ---- Filter (FAQ nach Store, Events nach Kategorie) ----
     <div data-filter="ziel-id" data-filter-key="stores|category"> mit Buttons [data-filter-value].
     Ziel-Elemente tragen data-stores="soest alle" bzw. data-category="special".
     Gruppen [data-filter-group] werden ausgeblendet, wenn nichts darin sichtbar ist. */
  $$("[data-filter]").forEach((group) => {
    const target = document.getElementById(group.dataset.filter);
    if (!target) return;
    const key = group.dataset.filterKey || "stores";
    const buttons = $$("[data-filter-value]", group);
    const empty = document.getElementById(group.dataset.filter + "-empty");
    const apply = (value) => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filterValue === value)));
      let visible = 0;
      $$(`[data-${key}]`, target).forEach((el) => {
        const values = el.dataset[key].split(" ");
        const show = value === "alle" || values.includes(value) || values.includes("alle");
        el.hidden = !show;
        // Kartenraster: das umgebende <li> mit ausblenden
        const li = el.parentElement.closest("li");
        if (li && target.contains(li)) li.hidden = !show;
        if (show) visible++;
      });
      $$("[data-filter-group]", target).forEach((g) => {
        g.hidden = !$$(`[data-${key}]`, g).some((el) => !el.hidden);
      });
      if (empty) empty.hidden = visible > 0;
    };
    buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.filterValue)));
    const preset = new URLSearchParams(location.search).get(key === "stores" ? "store" : key);
    apply(preset && buttons.some((b) => b.dataset.filterValue === preset) ? preset : "alle");
  });

  /* ---- Store-Vorauswahl über ?store=… (Kontakt) ---- */
  const params = new URLSearchParams(location.search);
  const storeParam = params.get("store");
  if (storeParam) {
    const select = $(`select[name="store"]`);
    if (select && $(`option[value="${CSS.escape(storeParam)}"]`, select)) select.value = storeParam;
  }

  /* ---- Buchungsseite: RequestHub-Formular je nach ?event / ?store ---- */
  const bookingData = $("#booking-data");
  if (bookingData) {
    const data = JSON.parse(bookingData.textContent);
    const frame = $("[data-booking-frame]");
    const link = $("[data-booking-link]");
    const embed = $("[data-booking-embed]");
    const missing = $("[data-booking-missing]");
    const title = $("[data-booking-title]");
    const offerSelect = $("[data-booking-offer]");
    const show = (key, store) => {
      const offer = data.offers[key] || data.offers[""];
      let url = offer.url;
      let label = offer.title;
      if (!key && store && data.stores[store]) {
        url = data.stores[store];
        label = `Keramik bemalen in ${data.storeNames[store]}`;
      }
      title.textContent = label;
      offerSelect.value = data.offers[key] ? key : "";
      embed.hidden = !url;
      missing.hidden = !!url;
      if (url && frame.getAttribute("src") !== url) {
        frame.src = url;
        link.href = url;
      }
    };
    show(params.get("event") || "", storeParam);
    offerSelect.addEventListener("change", () => {
      const key = offerSelect.value;
      history.replaceState(null, "", key ? `?event=${key}` : location.pathname);
      show(key, null);
    });
  }

  /* ---- Datumsfelder: keine Vergangenheit ---- */
  const isoToday = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $$("input[type='date']").forEach((d) => (d.min = isoToday));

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
