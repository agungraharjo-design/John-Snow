/* ============================================================
   Interactive Deck Controller — John Snow, Broad Street 1854
   Vanilla JS. No frameworks. Local state only.
   ============================================================ */

(function () {
  "use strict";

  const slides = DECK.slides;
  const total = slides.length;

  // ---------- DOM refs ----------
  const stage = document.getElementById("deck-stage");
  const slideEls = Array.from(stage.querySelectorAll(".slide"));
  const currentNum = document.getElementById("current-slide");
  const totalNum = document.getElementById("total-slides");
  const progressFill = document.getElementById("progress-fill");
  const prevBtn = document.getElementById("prev-slide");
  const nextBtn = document.getElementById("next-slide");
  const homeBtn = document.getElementById("home-slide");
  const sourceToggle = document.getElementById("source-toggle");
  const sourceDrawer = document.getElementById("source-drawer");
  const sourceClose = document.getElementById("source-close");
  const sourceOverlay = document.getElementById("source-overlay");
  const fullscreenToggle = document.getElementById("fullscreen-toggle");

  totalNum.textContent = total;

  // ---------- State ----------
  let index = 0;
  let activeMilestone = null;
  let activeFilter = null;
  let checkpointSelection = null;
  let stepperStep = 0;

  // ---------- Navigation ----------
  function goTo(i) {
    const clamped = Math.max(0, Math.min(i, total - 1));
    if (clamped === index) return;
    index = clamped;

    slideEls.forEach((slide, n) => {
      const active = n === index;
      slide.hidden = !active;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });

    currentNum.textContent = index + 1;
    progressFill.style.width = ((index + 1) / total * 100) + "%";

    const activeSlide = slideEls[index];
    const titleEl = activeSlide.querySelector("[data-slide-title]");
    if (titleEl) titleEl.focus?.({ preventScroll: true });

    // Reset per-slide interaction state
    resetSlideInteraction(index);
    history.replaceState(null, "", "#" + activeSlide.id);
  }

  function next() { goTo(index + 1); }
  function previous() { goTo(index - 1); }

  prevBtn.addEventListener("click", previous);
  nextBtn.addEventListener("click", next);
  homeBtn.addEventListener("click", () => goTo(0));

  // ---------- Keyboard ----------
  document.addEventListener("keydown", function (e) {
    const tag = (e.target.tagName || "").toLowerCase();
    const inControl = ["input", "textarea", "button"].includes(tag) ||
      e.target.closest(".filter-toggle") ||
      e.target.closest(".timeline-milestone") ||
      e.target.closest(".checkpoint-option") ||
      e.target.closest(".stepper-btn") ||
      e.target.closest(".reveal-button") ||
      e.target.closest(".evidence-reveal") ||
      e.target.closest(".checkpoint-reveal");

    if (e.key === "Escape") {
      closeSource();
      if (document.fullscreenElement) document.exitFullscreen?.();
      return;
    }

    // Let local controls take priority
    if (inControl) return;

    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); previous(); }
    else if (e.key === "Home") { e.preventDefault(); goTo(0); }
    else if (e.key === "End") { e.preventDefault(); goTo(total - 1); }
  });

  // ---------- Slide 01: timeline ----------
  function initTimeline() {
    const milestones = document.querySelectorAll(".timeline-milestone");
    milestones.forEach((btn) => {
      btn.addEventListener("click", function () {
        const m = parseInt(btn.getAttribute("data-milestone"), 10);
        const note = document.getElementById("note-" + m);

        // Close any open note
        document.querySelectorAll(".timeline-note").forEach((n) => {
          n.hidden = true;
          const parentBtn = n.parentElement.querySelector(".timeline-milestone.is-active");
          if (parentBtn) parentBtn.classList.remove("is-active");
          if (parentBtn) parentBtn.setAttribute("aria-expanded", "false");
        });

        if (activeMilestone === m) {
          activeMilestone = null;
          note.hidden = true;
          btn.classList.remove("is-active");
          btn.setAttribute("aria-expanded", "false");
        } else {
          activeMilestone = m;
          note.hidden = false;
          btn.classList.add("is-active");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  // ---------- Slide 02: evidence reveal ----------
  function initEvidence() {
    const btn = document.getElementById("reveal-02");
    const content = document.getElementById("evidence-02");
    btn.addEventListener("click", function () {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      btn.classList.toggle("is-expanded", !expanded);
      content.hidden = expanded;
    });
  }

  // ---------- Slide 03: filter toggles ----------
  function initFilters() {
    const toggles = document.querySelectorAll(".filter-toggle");
    toggles.forEach((btn) => {
      btn.addEventListener("click", function () {
        const key = btn.getAttribute("data-filter");
        if (key === "reset") {
          document.querySelectorAll(".filter-toggle").forEach((b) => {
            b.classList.remove("is-pressed");
            b.setAttribute("aria-pressed", "false");
          });
          document.querySelectorAll(".case-user, .case-probable, .case-nonuser").forEach((el) => {
            el.style.opacity = "";
            el.style.borderColor = "";
          });
          activeFilter = null;
          return;
        }

        const isPressed = btn.classList.contains("is-pressed");
        // Toggle single filter
        document.querySelectorAll(".filter-toggle").forEach((b) => {
          if (b !== btn) {
            b.classList.remove("is-pressed");
            b.setAttribute("aria-pressed", "false");
          }
        });

        if (!isPressed) {
          btn.classList.add("is-pressed");
          btn.setAttribute("aria-pressed", "true");
          activeFilter = key;
          applyFilter(key);
        } else {
          btn.classList.remove("is-pressed");
          btn.setAttribute("aria-pressed", "false");
          activeFilter = null;
          clearFilters();
        }
      });
    });
  }

  function applyFilter(key) {
    const map = document.querySelector(".slide-image[alt*='pompa Broad Street']") || document.querySelector("#slide-03 .slide-image");
    // The filter operates on the underlying image's visual elements.
    // Since the map is a raster image, we overlay an SVG mask that dims
    // non-relevant categories and highlights the selected one.
    const slide = document.getElementById("slide-03");
    const slideOverlay = slide.querySelector(".slide-overlay");
    let overlay = slide.querySelector(".filter-svg-overlay");
    if (!overlay) {
      overlay = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      overlay.setAttribute("class", "filter-svg-overlay");
      overlay.setAttribute("viewBox", "0 0 100 100");
      overlay.style.position = "absolute";
      overlay.style.inset = "0";
      overlay.style.width = "100%";
      overlay.style.height = "100%";
      overlay.style.pointerEvents = "none";
      overlay.style.borderRadius = "inherit";
      // Insert as first child of the overlay so filter buttons stay on top
      slideOverlay.insertBefore(overlay, slideOverlay.firstChild);
    }
    overlay.innerHTML = "";

    // Schematic highlight ring around the Broad Street pump area (center of map)
    const ring = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    ring.setAttribute("cx", "50");
    ring.setAttribute("cy", "52");
    ring.setAttribute("rx", key === "pump-users" ? "22" : key === "probable" ? "14" : "18");
    ring.setAttribute("ry", key === "pump-users" ? "20" : key === "probable" ? "12" : "16");
    ring.setAttribute("fill", "none");
    ring.setAttribute("stroke", key === "non-users" ? "#1f7a6e" : "#a83232");
    ring.setAttribute("stroke-width", "2.5");
    ring.setAttribute("stroke-dasharray", key === "pump-users" ? "6 3" : "none");
    overlay.appendChild(ring);

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", "50");
    label.setAttribute("y", key === "pump-users" ? "78" : "80");
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("font-size", "3.5");
    label.setAttribute("font-family", "sans-serif");
    label.setAttribute("fill", key === "non-users" ? "#1f7a6e" : "#a83232");
    label.setAttribute("font-weight", "bold");
    label.textContent = key === "pump-users" ? "Fokus: pengguna pompa (91%)" :
                       key === "probable" ? "Kemungkinan pengguna (1%)" :
                       "Bukan pengguna (8%)";
    overlay.appendChild(label);
  }

  function clearFilters() {
    const overlay = document.querySelector(".filter-svg-overlay");
    if (overlay) overlay.innerHTML = "";
  }

  // ---------- Slide 04: decision checkpoint ----------
  function initCheckpoint() {
    const options = document.querySelectorAll(".checkpoint-option");
    const revealBtn = document.getElementById("reveal-04");
    const answer = document.getElementById("answer-04");

    options.forEach((opt) => {
      opt.addEventListener("click", function () {
        options.forEach((o) => { o.classList.remove("is-selected"); o.setAttribute("aria-pressed", "false"); });
        this.classList.add("is-selected");
        this.setAttribute("aria-pressed", "true");
        checkpointSelection = this.getAttribute("data-predict");
        revealBtn.classList.remove("is-disabled");
        revealBtn.removeAttribute("disabled");
      });
    });

    revealBtn.addEventListener("click", function () {
      const expanded = revealBtn.getAttribute("aria-expanded") === "true";
      revealBtn.setAttribute("aria-expanded", String(!expanded));
      revealBtn.classList.toggle("is-expanded", !expanded);
      answer.hidden = expanded;
    });
  }

  // ---------- Slide 05: stepper ----------
  const stepperStages = document.querySelectorAll(".stepper-stage");
  const stepperDetail = document.getElementById("stepper-detail");
  const prevStepBtn = document.getElementById("prev-step");
  const nextStepBtn = document.getElementById("next-step");
  const showAllBtn = document.getElementById("show-all");
  const resetStepBtn = document.getElementById("reset-step");

  function renderStep() {
    stepperStages.forEach((s, i) => {
      s.classList.remove("is-current", "is-done");
      if (i < stepperStep) s.classList.add("is-done");
      if (i === stepperStep) s.classList.add("is-current");
    });

    if (stepperStep < 5) {
      const step = DECK.slides[4].steps[stepperStep];
      stepperDetail.innerHTML = "";
      const p = document.createElement("p");
      p.textContent = step.detail;
      stepperDetail.appendChild(p);
    } else {
      // Show legacy
      const wrap = document.createElement("div");
      const title = document.createElement("p");
      title.style.fontWeight = "700";
      title.style.marginBottom = "0.4rem";
      title.style.color = "var(--color-navy)";
      title.textContent = "Warisan metode";
      wrap.appendChild(title);
      DECK.slides[4].legacy.forEach((item) => {
        const li = document.createElement("p");
        li.style.margin = "0.2rem 0";
        li.style.fontSize = "0.85rem";
        li.textContent = "• " + item;
        wrap.appendChild(li);
      });
      stepperDetail.innerHTML = "";
      stepperDetail.appendChild(wrap);
    }

    prevStepBtn.disabled = stepperStep === 0;
    nextStepBtn.disabled = stepperStep >= 5;
  }

  function initStepper() {
    prevStepBtn.addEventListener("click", () => { if (stepperStep > 0) { stepperStep--; renderStep(); } });
    nextStepBtn.addEventListener("click", () => { if (stepperStep < 5) { stepperStep++; renderStep(); } });
    showAllBtn.addEventListener("click", () => { stepperStep = 5; renderStep(); });
    resetStepBtn.addEventListener("click", () => { stepperStep = 0; renderStep(); });

    renderStep();
  }

  // ---------- Source drawer ----------
  function openSource() {
    sourceDrawer.removeAttribute("hidden");
    sourceOverlay.removeAttribute("hidden");
    sourceDrawer.classList.add("is-open");
    sourceOverlay.classList.add("is-visible");
    sourceToggle.setAttribute("aria-expanded", "true");
    sourceDrawer.setAttribute("aria-hidden", "false");
  }
  function closeSource() {
    sourceDrawer.classList.remove("is-open");
    sourceOverlay.classList.remove("is-visible");
    sourceDrawer.setAttribute("aria-hidden", "true");
    sourceToggle.setAttribute("aria-expanded", "false");
    // Re-hide after transition completes
    setTimeout(() => {
      sourceDrawer.setAttribute("hidden", "");
      sourceOverlay.setAttribute("hidden", "");
    }, 260);
  }
  sourceToggle.addEventListener("click", openSource);
  sourceClose.addEventListener("click", closeSource);
  sourceOverlay.addEventListener("click", closeSource);

  // ---------- Fullscreen ----------
  fullscreenToggle.addEventListener("click", function () {
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      document.documentElement.requestFullscreen?.();
    }
  });

  // ---------- Reset per-slide interaction ----------
  function resetSlideInteraction(i) {
    if (i === 0) {
      activeMilestone = null;
      document.querySelectorAll(".timeline-note").forEach((n) => { n.hidden = true; });
      document.querySelectorAll(".timeline-milestone").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-expanded", "false");
      });
    } else if (i === 1) {
      const btn = document.getElementById("reveal-02");
      const content = document.getElementById("evidence-02");
      btn.setAttribute("aria-expanded", "false");
      btn.classList.remove("is-expanded");
      content.hidden = true;
    } else if (i === 2) {
      document.querySelectorAll(".filter-toggle").forEach((b) => {
        b.classList.remove("is-pressed");
        b.setAttribute("aria-pressed", "false");
      });
      clearFilters();
      activeFilter = null;
      const callout = document.getElementById("callout-03");
      if (callout) callout.hidden = true;
    } else if (i === 3) {
      document.querySelectorAll(".checkpoint-option").forEach((o) => {
        o.classList.remove("is-selected");
        o.setAttribute("aria-pressed", "false");
      });
      checkpointSelection = null;
      const revealBtn = document.getElementById("reveal-04");
      revealBtn.classList.add("is-disabled");
      revealBtn.setAttribute("aria-expanded", "false");
      revealBtn.removeAttribute("disabled");
      const answer = document.getElementById("answer-04");
      answer.hidden = true;
    } else if (i === 4) {
      // Reset stepper state without re-binding listeners
      stepperStep = 0;
      if (typeof renderStep === "function") renderStep();
    }
  }

  // ---------- Init ----------
  function init() {
    // Check for hash on load
    const hash = location.hash.replace("#", "");
    const startIdx = slideEls.findIndex((s) => s.id === hash);
    index = startIdx >= 0 ? startIdx : 0;

    slideEls.forEach((slide, n) => {
      slide.hidden = n !== index;
      slide.classList.toggle("is-active", n === index);
      slide.setAttribute("aria-hidden", String(n !== index));
    });

    currentNum.textContent = index + 1;
    progressFill.style.width = ((index + 1) / total * 100) + "%";

    initTimeline();
    initEvidence();
    initFilters();
    initCheckpoint();
    initStepper();

    // If we landed on slide 5, reset stepper
    if (index === 4) { stepperStep = 0; }
  }

  // Expose for debugging / external hooks
  window.JohnSnowDeck = { goTo, next, previous, get index() { return index; } };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();