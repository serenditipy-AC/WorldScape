/* WorldScape 3.0 project page behaviour.
   No framework, no CDN. All copy lives in data/site-data.js (window.SITE) and
   data/metrics.js (window.METRICS); this file only wires up behaviour. */
(() => {
  "use strict";

  const SITE = window.SITE || {};
  const M = window.METRICS || { showcase: { cases: [] }, conditions: { cases: [] } };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const num = (v, d = 3) => (v == null ? null : Number(v).toFixed(d));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const caseById = Object.fromEntries(M.showcase.cases.map((c) => [c.id, c]));
  const condById = Object.fromEntries(M.conditions.cases.map((c) => [c.id, c]));

  /* ---------------- scroll reveal ---------------- */
  function reveal() {
    const nodes = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("visible"));
      return;
    }
    const show = (n) => n.classList.add("visible");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (show(e.target), io.unobserve(e.target))),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.04 }
    );
    nodes.forEach((n) => io.observe(n));
    /* failsafe: the observer is a nicety, never a gate on content */
    setTimeout(() => nodes.forEach(show), 2600);
  }

  /* ---------------- lazy video helper ---------------- */
  function arm(video) {
    if (!video || video.dataset.armed) return;
    const src = video.dataset.src;
    if (src && !video.src) video.src = src;
    video.dataset.armed = "1";
  }
  function play(video) {
    arm(video);
    video && video.play().catch(() => {});
  }

  /* Muted inline loops play by themselves while on screen and pause when they
     leave it, so a long page never has more than a handful decoding at once.
     The poster stays on top until the first frame is actually painted. */
  const inView = "IntersectionObserver" in window
    ? new IntersectionObserver(
        (es) => es.forEach((e) => {
          const v = e.target;
          if (e.isIntersecting) play(v);
          else v.pause();
        }),
        { threshold: 0.35 }
      )
    : null;
  function autoplay(video, host) {
    if (!video) return;
    video.addEventListener("playing", () => host && host.classList.add("playing"), { once: true });
    if (reduced) return;
    if (inView) inView.observe(video);
    else play(video);
  }

  /* ---------------- hero carousel ----------------
     Each slide is the neural render with its white-box input stacked on top,
     clipped at --split. A slide opens on the geometry and a divider sweeps
     across to reveal the render; on a pointer device the divider then follows
     the cursor. Slides advance on their own, timed by actual playback so a
     stalled video never gets skipped, and hold while the pointer is on them. */
  function hero() {
    const items = SITE.hero || [];
    const stage = $("#hero-media");
    const tabs = $("#hero-tabs");
    const cr = $("#carousel");
    const cap = $("#hero-caption");
    if (!stage || !items.length) return;
    const T = SITE.heroText || {};
    const n = items.length;
    const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const ICON = {
      pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.6" y="5" width="3.8" height="14" rx="1.1"/><rect x="13.6" y="5" width="3.8" height="14" rx="1.1"/></svg>',
      play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.6v12.8a.9.9 0 0 0 1.37.77l10.2-6.4a.9.9 0 0 0 0-1.54L9.37 4.83A.9.9 0 0 0 8 5.6z"/></svg>',
    };
    const SPAN = 11;          // seconds of playback per slide before advancing
    const HOLD = 650;         // ms of pure geometry before the reveal starts
    const SWEEP = 1500;       // ms for the reveal sweep

    let i = -1;
    let paused = reduced;     // user (or reduced-motion) pause
    let visible = true;       // hero on screen
    let modal = false;        // a dialog is covering the page
    let hovering = false;
    let hintShown = false;
    let acc = 0, lastT = 0, token = 0, raf = 0;

    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const live = () => !paused && visible && !modal;

    const slides = items.map((it, k) => {
      const card = el("div", "hero-card");
      card.dataset.index = k;
      card.innerHTML =
        `<video class="hc-render" muted loop playsinline preload="${k ? "none" : "auto"}" data-src="${it.video}"></video>` +
        `<img class="hc-poster" src="${it.poster}" alt="${it.label}" decoding="async">` +
        (it.geo
          ? `<div class="hc-geo"><video muted loop playsinline preload="${k ? "none" : "auto"}" data-src="${it.geo}"></video>` +
            `<img src="${it.geoPoster}" alt="" decoding="async"></div><span class="hc-line hc-ui"></span>` +
            `<span class="hc-chip r hc-ui">${it.geoLabel}</span>`
          : "") +
        `<span class="hc-chip l hc-ui"><i></i>${T.render || "Neural render"}</span>` +
        (canHover && it.geo ? `<span class="hc-hint hc-ui">${T.hint || ""}</span>` : "") +
        `<button class="hc-ctrl hc-ui" type="button"></button>`;
      stage.append(card);

      const s = { it, k, card, render: $(".hc-render", card), geo: $(".hc-geo video", card), split: 1, target: null, anim: 0 };
      /* "playing" fires before the first frame is decoded, so the poster would
         drop out onto black. Wait for a frame to actually be presented. */
      const painted = (v, cls) => {
        const mark = () => card.classList.add(cls);
        if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(mark);
        else v.addEventListener("timeupdate", mark, { once: true });
      };
      painted(s.render, "playing");
      if (s.geo) painted(s.geo, "geo-playing");

      card.addEventListener("click", () => (k === i ? caseById[it.caseId] && openCase(it.caseId) : go(k)));
      $(".hc-ctrl", card).addEventListener("click", (e) => {
        e.stopPropagation();
        paused = !paused;
        sync();
      });
      if (canHover && s.geo) {
        card.addEventListener("pointermove", (e) => {
          if (k !== i) return;
          const r = card.getBoundingClientRect();
          s.target = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          cancelAnimationFrame(s.anim);
          s.anim = 0;
          hovering = true;
          card.classList.remove("hint");
          hintShown = true;
        });
        card.addEventListener("pointerleave", () => {
          if (k !== i) return;
          hovering = false;
          s.target = null;
          tween(s, 1, 700);
        });
      }

      const b = el("button", "", `<span class="t">${it.tab}</span><span class="fill"></span>`);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.addEventListener("click", () => go(k));
      tabs && tabs.append(b);
      return s;
    });
    const tabBtns = tabs ? $$("button", tabs) : [];

    function setSplit(s, v) {
      s.split = v;
      const st = s.card.style;
      st.setProperty("--split", (v * 100).toFixed(2) + "%");
      st.setProperty("--line-o", v > 0.004 && v < 0.996 ? "1" : "0");
      st.setProperty("--cl-o", v > 0.16 ? "1" : "0");
      st.setProperty("--cr-o", v < 0.84 ? "1" : "0");
    }
    function tween(s, to, ms, done) {
      cancelAnimationFrame(s.anim);
      const from = s.split, t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / ms);
        setSplit(s, from + (to - from) * ease(t));
        if (t < 1) s.anim = requestAnimationFrame(step);
        else { s.anim = 0; done && done(); }
      };
      s.anim = requestAnimationFrame(step);
    }
    function playSlide(s) {
      play(s.render);
      if (s.geo) play(s.geo);
    }
    function pauseSlide(s) {
      s.render.pause();
      if (s.geo) s.geo.pause();
    }
    function sync() {
      const s = slides[i];
      if (s) (live() ? playSlide : pauseSlide)(s);
      slides.forEach((x) => {
        const c = $(".hc-ctrl", x.card);
        c.innerHTML = paused ? ICON.play : ICON.pause;
        c.setAttribute("aria-label", paused ? T.play || "Play" : T.pause || "Pause");
      });
    }

    function caption(it, first) {
      const fill = () => {
        $("#hero-label").textContent = it.label;
        $("#hero-description").textContent = it.description;
        const meta = $("#hero-meta");
        meta.innerHTML =
          (it.meta || []).map((m) => `<span>${m}</span>`).join("") +
          `<button class="cap-open" type="button">${T.open || "Open this rollout"} →</button>`;
        $(".cap-open", meta).addEventListener("click", () => openCase(it.caseId));
      };
      if (first || reduced) return fill();
      cap.classList.add("swap");
      setTimeout(() => { fill(); cap.classList.remove("swap"); }, 230);
    }

    let ambOn = 0;
    const amb = $$("#hero-ambient i");
    function ambient(it) {
      if (amb.length < 2) return;
      ambOn ^= 1;
      amb[ambOn].style.backgroundImage = `url("${it.poster}")`;
      amb[ambOn].classList.add("on");
      amb[ambOn ^ 1].classList.remove("on");
    }

    function start(s) {
      const my = ++token;
      acc = 0;
      lastT = 0;
      hovering = false;
      s.target = null;
      arm(s.render);
      if (s.geo) arm(s.geo);
      try { s.render.currentTime = 0; if (s.geo) s.geo.currentTime = 0; } catch (e) { /* not loaded yet */ }
      if (reduced || !s.geo) { setSplit(s, 1); sync(); return; }
      setSplit(s, 0);
      sync();
      /* reveal once both layers are actually moving, or after a grace period */
      const ready = Promise.race([
        Promise.all([s.render, s.geo].map((v) => new Promise((r) => (v.paused ? v.addEventListener("playing", r, { once: true }) : r())))),
        new Promise((r) => setTimeout(r, 2200)),
      ]);
      ready.then(() => setTimeout(() => {
        if (my !== token || s.target != null) return;
        tween(s, 1, SWEEP, () => {
          if (my !== token || hintShown || !canHover) return;
          s.card.classList.add("hint");
          setTimeout(() => s.card.classList.remove("hint"), 4200);
        });
      }, HOLD));
    }
    function stop(s) {
      cancelAnimationFrame(s.anim);
      s.anim = 0;
      pauseSlide(s);
      s.card.classList.remove("playing", "geo-playing", "hint");
      setSplit(s, 1);
    }

    function go(k) {
      k = (k + n) % n;
      if (k === i) return;
      const first = i < 0;
      i = k;
      slides.forEach((s, j) => {
        const d = (j - i + n) % n;
        const pos = d === 0 ? "active" : d === 1 ? "next" : d === n - 1 ? "prev" : "hidden";
        s.card.dataset.position = pos;
        s.card.tabIndex = pos === "active" ? 0 : -1;
        if (pos !== "active") stop(s);
      });
      tabBtns.forEach((b, j) => {
        b.classList.toggle("active", j === i);
        b.setAttribute("aria-selected", j === i ? "true" : "false");
        $(".fill", b).style.transform = "scaleX(0)";
      });
      caption(items[i], first);
      ambient(items[i]);
      start(slides[i]);
      /* warm the next slide so the switch does not wait on the network */
      const nx = slides[(i + 1) % n];
      nx.render.preload = "auto";
      arm(nx.render);
      if (nx.geo) { nx.geo.preload = "auto"; arm(nx.geo); }
    }

    function tick() {
      raf = requestAnimationFrame(tick);
      const s = slides[i];
      if (!s) return;
      const r = s.render;
      /* keep the geometry layer locked to the render */
      if (s.geo && !r.paused && r.readyState > 2) {
        const diff = r.currentTime - s.geo.currentTime;
        if (Math.abs(diff) > 0.3) {
          if (!s.geo.seeking) s.geo.currentTime = r.currentTime;
          s.geo.playbackRate = 1;
        } else s.geo.playbackRate = Math.abs(diff) > 0.025 ? 1 + Math.max(-0.12, Math.min(0.12, diff)) : 1;
      }
      /* cursor-follow with a little lag, so the divider feels weighted */
      if (s.target != null) setSplit(s, s.split + (s.target - s.split) * 0.2);
      /* auto-advance on accumulated playback */
      const t = r.currentTime;
      if (!reduced && live() && !hovering && !r.paused) {
        const dt = t - lastT;
        if (dt > 0 && dt < 0.5) acc += dt;
      }
      lastT = t;
      const span = Math.min(SPAN, (r.duration || SPAN) - 0.2);
      const fill = tabBtns[i] && $(".fill", tabBtns[i]);
      if (fill) fill.style.transform = `scaleX(${Math.min(1, acc / span).toFixed(4)})`;
      if (acc >= span) go(i + 1);
    }

    $("#hero-prev").addEventListener("click", () => go(i - 1));
    $("#hero-next").addEventListener("click", () => go(i + 1));
    cr.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") go(i - 1);
      if (e.key === "ArrowRight") go(i + 1);
    });
    let x0 = null;
    cr.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    cr.addEventListener("touchend", (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 42) go(i + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        sync();
        if (visible && !raf) tick();
        if (!visible && raf) { cancelAnimationFrame(raf); raf = 0; }
      }, { threshold: 0.15 }).observe(cr);
    }
    new MutationObserver(() => {
      const m = document.body.classList.contains("modal-open");
      if (m !== modal) { modal = m; sync(); }
    }).observe(document.body, { attributes: true, attributeFilter: ["class"] });

    go(0);
    if (!raf) tick();
  }

  /* ---------------- figures: lazy img + zoom dialog ---------------- */
  function figures() {
    const dlg = $("#figure-dialog");
    const full = $("#figure-full");
    const title = $("#figure-title");

    $$("figure[data-figure]").forEach((fig) => {
      const name = fig.dataset.figure;
      const src = `assets/figures/${name}.webp`;
      const label = fig.dataset.title || name;
      const dims = (SITE.figureDims || {})[name];
      const btn = el("button");
      btn.type = "button";
      btn.setAttribute("aria-label", `Enlarge: ${label}`);
      btn.innerHTML = `<img src="${src}" alt="${label}" loading="lazy" decoding="async"${
        dims ? ` width="${dims[0]}" height="${dims[1]}"` : ""
      }>`;
      btn.addEventListener("click", () => {
        full.src = src;
        full.alt = label;
        title.textContent = label;
        dlg.showModal();
      });
      fig.prepend(btn);
    });

    $(".figure-close", dlg).addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => e.target === dlg && dlg.close());
  }

  function switchers() {
    $$(".figure-switcher").forEach((sw) => {
      const figs = $$(".switcher-figure", sw);
      if (!figs.length) return;
      const tabs = el("div", "tabs");
      tabs.setAttribute("role", "tablist");
      figs.forEach((f, k) => {
        const b = el("button", k ? "" : "active", f.dataset.tab);
        b.type = "button";
        b.setAttribute("role", "tab");
        b.addEventListener("click", () => {
          figs.forEach((g, j) => g.classList.toggle("active", j === k));
          $$("button", tabs).forEach((c, j) => c.classList.toggle("active", j === k));
        });
        tabs.append(b);
      });
      figs[0].classList.add("active");
      sw.prepend(tabs);
    });
  }

  /* ---------------- case rows (marquee) ---------------- */
  function caseRows() {
    const host = $("#case-rows");
    if (!host) return;
    (SITE.caseRows || []).forEach((row) => {
      const sec = el("section", "case-row");
      const head = el("div", "row-heading");
      head.innerHTML = `<h3>${row.title}<span class="row-sub">${row.sub}</span></h3>`;
      const ctrl = el("div", "row-controls");
      ctrl.innerHTML =
        `<button type="button" aria-label="Scroll left">←</button>` +
        `<button type="button" aria-label="Scroll right">→</button>`;
      head.append(ctrl);

      const mq = el("div", "marquee");
      const track = el("div", "marquee-track");
      row.cases.forEach((id) => {
        const c = caseById[id];
        if (!c) return;
        track.append(card(c, row));
      });
      mq.append(track);
      sec.append(head, mq);
      host.append(sec);

      const step = () => Math.max(260, mq.clientWidth * 0.75);
      $$("button", ctrl)[0].addEventListener("click", () => mq.scrollBy({ left: -step(), behavior: "smooth" }));
      $$("button", ctrl)[1].addEventListener("click", () => mq.scrollBy({ left: step(), behavior: "smooth" }));
      dragScroll(mq);
    });
  }

  function card(c, row) {
    const labels = SITE.caseLabels || {};
    const b = el("button", "case-card");
    b.type = "button";
    b.dataset.caseId = c.id;
    b.innerHTML =
      `<span class="case-visual">` +
      `<video muted loop playsinline preload="none" data-src="assets/cases/${c.id}/preview.mp4"></video>` +
      `<img src="assets/cases/${c.id}/poster.webp" alt="" loading="lazy" decoding="async" width="864" height="480">` +
      `<span class="case-tag">${c.frames} frames · ${c.seconds.toFixed(1)} s</span></span>` +
      `<span class="case-label">${(labels[c.id] || {}).title || c.titleEn}</span>` +
      `<span class="case-instr">${(labels[c.id] || {}).sub || c.domainEn}</span>`;
    autoplay($("video", b), b);
    b.addEventListener("click", () => openCase(c.id, row));
    return b;
  }

  function dragScroll(mq) {
    let down = false, x0 = 0, s0 = 0, moved = 0;
    mq.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = 0; x0 = e.clientX; s0 = mq.scrollLeft;
      mq.classList.add("dragging");
    });
    mq.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - x0;
      moved = Math.max(moved, Math.abs(dx));
      mq.scrollLeft = s0 - dx;
    });
    const up = () => { down = false; mq.classList.remove("dragging"); };
    mq.addEventListener("pointerup", up);
    mq.addEventListener("pointercancel", up);
    mq.addEventListener("pointerleave", up);
    mq.addEventListener("click", (e) => { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  /* ---------------- case dialog ---------------- */
  let order = [], at = 0;
  function openCase(id, row) {
    const dlg = $("#case-dialog");
    if (!dlg) return;
    order = row ? row.cases.slice() : (SITE.caseRows || []).flatMap((r) => r.cases);
    at = Math.max(0, order.indexOf(id));
    fillCase();
    if (!dlg.open) dlg.showModal();
  }

  function fillCase() {
    const dlg = $("#case-dialog");
    const c = caseById[order[at]];
    if (!c) return;
    const t = SITE.dialog || {};
    const lab = (SITE.caseLabels || {})[c.id] || {};

    const gen = $("#dlg-generated");
    const cmp = $("#dlg-comparison");
    gen.src = `assets/cases/${c.id}/generated.mp4`;
    gen.poster = `assets/cases/${c.id}/poster.webp`;
    $("#dlg-cmp-wrap").hidden = !c.hasComparison;
    if (c.hasComparison) cmp.src = `assets/cases/${c.id}/comparison.mp4`;
    else cmp.removeAttribute("src");
    $("#dlg-cmp-title").innerHTML = `${t.comparison || "Four-up comparison"}<span>${
      c.clay ? t.panelsClay || "clay / normal / output / ground truth" : c.pairedGt ? t.panels || "depth / normal / output / ground truth" : t.panelsNoGt || "depth / normal / output / reference"
    }</span>`;
    $("#dlg-gen-title").innerHTML = `${t.output || "Model output"}<span>${c.width}×${c.height} · ${c.frames} frames · ${c.fps} fps</span>`;

    $("#dlg-eyebrow").textContent = lab.domain || c.domainEn;
    $("#dialog-title").textContent = lab.title || c.titleEn;
    $("#dlg-lede").textContent = lab.lede || "";

    const m = c.metrics;
    const rows = [];
    const put = (k, v) => rows.push(`<div><span>${k}</span><span${v == null ? ' class="na"' : ""}>${v == null ? (t.notPaired || "no paired reference") : v}</span></div>`);
    if (m.ssim != null) put(t.ssim || "SSIM vs. ground truth", num(m.ssim));
    if (m.gray_ssim != null) put(t.graySsim || "Gray SSIM vs. ground truth", num(m.gray_ssim));
    if (m.late_ssim != null) put(t.lateSsim || "SSIM, final third", num(m.late_ssim));
    if (m.ssim_by_10s) put(t.ssimBy10 || "SSIM per 10 s", m.ssim_by_10s.map((v) => num(v)).join("  ·  "));
    if (m.motion_mae != null) put(t.motionMae || "Moving-region MAE", num(m.motion_mae, 1));
    if (m.temporal_mae != null) put(t.temporalMae || "Frame-to-frame MAE", num(m.temporal_mae, 1));
    put(t.sampler || "Sampler", `${c.steps} steps · CFG ${c.cfg} · chunk ${c.chunkLatents} · history ${c.historyLatents}`);
    put(t.split || "Split", c.split);
    $("#dlg-outcome").innerHTML = rows.join("");

    const refBox = $("#dlg-ref-box");
    refBox.hidden = false;
    $("#dlg-ref").src = `assets/cases/${c.id}/reference.webp`;
    $("#dlg-ref-cap").textContent = t.reference || "Appearance reference I₀ given to the renderer";

    const p = $("#dlg-prompt");
    p.textContent = c.promptFirst || "";
    p.hidden = !c.promptFirst;
    $("#dlg-prompt-title").hidden = !c.promptFirst;
    $("#dlg-prompt-title").textContent = c.promptCount > 1
      ? `${t.prompt || "Window prompt"} (1 / ${c.promptCount})`
      : (t.prompt || "Window prompt");

    $("#dlg-pos").textContent = `${at + 1} / ${order.length}`;
    if (!reduced) play(gen);
    if (c.hasComparison && !reduced) play(cmp);
  }

  function caseDialog() {
    const dlg = $("#case-dialog");
    if (!dlg) return;
    const stop = () => $$("video", dlg).forEach((v) => v.pause());
    $("#dialog-close").addEventListener("click", () => dlg.close());
    $("#dlg-prev").addEventListener("click", () => { at = (at - 1 + order.length) % order.length; fillCase(); });
    $("#dlg-next").addEventListener("click", () => { at = (at + 1) % order.length; fillCase(); });
    dlg.addEventListener("close", stop);
    dlg.addEventListener("click", (e) => e.target === dlg && dlg.close());
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") $("#dlg-prev").click();
      if (e.key === "ArrowRight") $("#dlg-next").click();
    });
    const sync = () => document.body.classList.toggle("modal-open", !!$$("dialog[open]").length);
    $$("dialog").forEach((d) => { d.addEventListener("close", sync); });
    new MutationObserver(sync).observe(document.body, { attributes: true, subtree: true, attributeFilter: ["open"] });

    /* deep links: #case-<id> opens that rollout directly */
    const fromHash = () => {
      const m = (location.hash || "").match(/^#case-(.+)$/);
      if (!m || !caseById[m[1]]) return;
      const row = (SITE.caseRows || []).find((r) => r.cases.includes(m[1]));
      openCase(m[1], row);
    };
    addEventListener("hashchange", fromHash);
    dlg.addEventListener("close", () => {
      if (/^#case-/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
    });
    fromHash();
  }

  /* ---------------- drag-to-compare sliders ---------------- */
  function compares() {
    const host = $("#compare-grid");
    if (!host) return;
    (SITE.compares || []).forEach((cmp) => {
      const wrap = el("div");
      const box = el("div", "compare");
      box.innerHTML =
        `<img src="assets/cases/${cmp.case}/kf_${cmp.phase}_${cmp.left}.webp" alt="${cmp.leftLabel}" loading="lazy" decoding="async" width="864" height="480">` +
        `<img class="after" src="assets/cases/${cmp.case}/kf_${cmp.phase}_${cmp.right}.webp" alt="${cmp.rightLabel}" loading="lazy" decoding="async">` +
        `<span class="tagl">${cmp.leftLabel}</span><span class="tagr">${cmp.rightLabel}</span>` +
        `<span class="handle"></span>`;
      box.style.setProperty("--split", "50%");
      wrap.append(box, el("p", "compare-caption", cmp.caption));
      host.append(wrap);

      const set = (clientX) => {
        const r = box.getBoundingClientRect();
        const pct = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
        box.style.setProperty("--split", pct.toFixed(2) + "%");
      };
      let down = false;
      box.addEventListener("pointerdown", (e) => { down = true; box.setPointerCapture(e.pointerId); set(e.clientX); });
      box.addEventListener("pointermove", (e) => down && set(e.clientX));
      box.addEventListener("pointerup", () => (down = false));
      box.addEventListener("pointercancel", () => (down = false));
    });
  }

  /* ---------------- keyframe grid ---------------- */
  function keyframeGrid() {
    const host = $("#kf-grid");
    if (!host) return;
    const spec = SITE.keyframeGrid;
    if (!spec) return;
    const c = caseById[spec.case];
    if (!c) return;
    const chans = spec.channels.filter((ch) => c.channels.includes(ch.key));
    const phases = c.phases;
    host.style.gridTemplateColumns = `max-content repeat(${phases.length}, minmax(var(--kf-col, 0px), 1fr))`;
    host.append(el("div"));
    phases.forEach((p) => host.append(el("div", "kf-head", (spec.phaseLabels || {})[p] || p)));
    chans.forEach((ch) => {
      const side = el("div", "kf-side", `<i style="--c:${ch.color}"></i>${ch.label}`);
      host.append(side);
      phases.forEach((p) => {
        const img = el("img");
        img.src = `assets/cases/${c.id}/kf_${p}_${ch.key}.webp`;
        img.alt = `${ch.label}, ${p}`;
        img.loading = "lazy";
        img.decoding = "async";
        img.width = 864; img.height = 480;
        host.append(img);
      });
    });
  }

  /* ---------------- horizontal bar chart ---------------- */
  /* Wide hosts get an SVG: a 1000-unit viewBox drawn at ~1100 px, so 13 units
     read as ~14 px. A phone would shrink those labels to 4 px and a label
     column would leave no room for the bars, so below 620 px the same rows are
     rendered as a plain HTML list with the label stacked above a CSS bar. */
  function hbars(host, opt) {
    const rows = opt.rows.filter((r) => r.value != null);
    if (!rows.length) return;
    const max = opt.max ?? Math.max(...rows.map((r) => r.value)) * 1.04;
    const fmt = (v) => (opt.fmt ? opt.fmt(v) : String(v));

    const stacked = () => {
      const list = el("ol", "hb");
      rows.forEach((r) => {
        const li = el("li", r.strong ? "strong" : "");
        li.innerHTML =
          `<div class="hb-head"><span class="hb-lab">${r.label}${
            r.sub ? `<small>${r.sub}</small>` : ""
          }</span><b class="hb-val">${fmt(r.value)}</b></div>` +
          `<div class="hb-track"><i style="width:${((r.value / max) * 100).toFixed(1)}%;background:${
            r.color || "var(--accent)"
          }"></i></div>`;
        list.append(li);
      });
      const chart = el("div", "chart stacked");
      chart.append(list);
      host.replaceChildren(chart);
    };

    const vector = () => {
      const W = opt.width ?? 1000, labelW = opt.labelW ?? 290, valW = opt.valW ?? 78;
      const rh = opt.rowHeight ?? 36, gap = 8, barH = opt.barHeight ?? 15;
      const H = rows.length * rh + 26;
      const x0 = labelW, x1 = W - valW;
      const sc = (v) => (v / max) * (x1 - x0);

      const svg = [`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${opt.title || ""}">`];
      (opt.ticks || []).forEach((t) => {
        const x = x0 + sc(t);
        svg.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H - 26}" stroke="var(--grid)" stroke-width="1"/>`);
        svg.push(`<text x="${x}" y="${H - 8}" text-anchor="middle" fill="var(--ink-4)" font-size="12">${t}${opt.tickSuffix || ""}</text>`);
      });
      rows.forEach((r, i) => {
        const y = i * rh + 4;
        const cy = y + rh / 2 - 4;
        svg.push(`<g class="row" data-i="${i}" tabindex="0">`);
        svg.push(`<rect class="hit" x="0" y="${y - 2}" width="${W}" height="${rh - gap + 6}" rx="6"/>`);
        svg.push(
          `<text class="lab" x="${labelW - 14}" y="${cy + 4}" text-anchor="end" fill="${
            r.strong ? "var(--ink)" : "var(--ink-2)"
          }" font-size="13"${r.strong ? ' font-weight="600"' : ""}>${r.label}</text>`
        );
        if (r.sub)
          svg.push(`<text class="lab" x="${labelW - 14}" y="${cy + 18}" text-anchor="end" fill="var(--ink-4)" font-size="11">${r.sub}</text>`);
        svg.push(
          `<rect class="seg" x="${x0}" y="${cy - barH / 2}" width="${Math.max(1.5, sc(r.value)).toFixed(1)}" height="${barH}" rx="3" fill="${
            r.color || "var(--accent)"
          }"${r.alpha ? ` opacity="${r.alpha}"` : ""}/>`
        );
        svg.push(
          `<text class="val" x="${x0 + sc(r.value) + 9}" y="${cy + 4}" font-size="13">${
            opt.fmt ? opt.fmt(r.value) : r.value
          }</text>`
        );
        svg.push(`</g>`);
      });
      svg.push(`</svg>`);

      const chart = el("div", "chart", svg.join(""));
      const tip = el("div", "tip");
      chart.append(tip);
      host.replaceChildren(chart);

      $$("g.row", chart).forEach((g) => {
        const r = rows[+g.dataset.i];
        const show = (e) => {
          if (!r.tip) return;
          g.classList.add("hot");
          tip.innerHTML = r.tip;
          tip.style.opacity = "1";
          const cb = chart.getBoundingClientRect();
          const gb = g.getBoundingClientRect();
          const x = (e && e.clientX ? e.clientX : gb.left + gb.width / 2) - cb.left;
          tip.style.left = Math.min(cb.width - tip.offsetWidth - 6, Math.max(6, x - tip.offsetWidth / 2)) + "px";
          tip.style.top = Math.max(2, gb.top - cb.top - tip.offsetHeight - 6) + "px";
        };
        const hide = () => { g.classList.remove("hot"); tip.style.opacity = "0"; };
        g.addEventListener("pointermove", show);
        g.addEventListener("pointerenter", show);
        g.addEventListener("pointerleave", hide);
        g.addEventListener("focus", show);
        g.addEventListener("blur", hide);
      });
    };

    const isNarrow = () => {
      const w = host.clientWidth || host.parentElement?.clientWidth || innerWidth;
      return w < 620;
    };
    const draw = () => (isNarrow() ? stacked() : vector());
    draw();
    let was = isNarrow(), t;
    addEventListener("resize", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const n = isNarrow();
        if (n !== was) { was = n; draw(); }
      }, 200);
    });
  }

  /* ---------------- throughput chart ---------------- */
  function throughput() {
    const host = $("#throughput-chart");
    if (!host || !SITE.throughput) return;
    const t = SITE.throughput;
    hbars(host, {
      title: t.title,
      max: 62,
      ticks: [0, 10, 20, 30, 40, 50, 60],
      tickSuffix: "",
      labelW: 330,
      fmt: (v) => v.toFixed(2),
      rows: t.rows.map((r) => ({
        label: r.label,
        sub: r.sub,
        value: r.fps,
        color: r.deployed ? "var(--render)" : r.distilled ? "#6fb3a4" : "var(--geo)",
        strong: !!r.deployed,
        tip: `<b>${r.fps.toFixed(2)} FPS</b> · ${r.steps} step${r.steps > 1 ? "s" : ""}<br>${r.sub}`,
      })),
    });
  }

  /* ---------------- per-case fidelity chart ---------------- */
  function fidelity() {
    const host = $("#fidelity-chart");
    if (!host) return;
    const labels = SITE.caseLabels || {};
    const rows = M.showcase.cases
      .filter((c) => c.pairedGt)
      .map((c) => {
        const v = c.metrics.ssim ?? c.metrics.gray_ssim;
        const late = c.metrics.late_ssim;
        return {
          label: (labels[c.id] || {}).title || c.titleEn,
          sub: `${c.frames}f · ${(labels[c.id] || {}).group || c.domainEn}`,
          value: v,
          color: c.domainEn.startsWith("SpatialVID Open-Domain") || c.id.includes("real") ? "var(--accent)" : c.id.includes("white_clay") ? "var(--geo)" : "var(--render)",
          tip: `<b>SSIM ${num(v)}</b>${late != null ? ` · final third ${num(late)}` : ""}<br>${c.split}`,
        };
      })
      .sort((a, b) => b.value - a.value);
    hbars(host, { rows, max: 1, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1], labelW: 330, fmt: (v) => v.toFixed(3) });
  }

  /* ---------------- condition study ---------------- */
  function conditions() {
    const spec = SITE.conditionStudy;
    const host = $("#cond-grid");
    const tabs = $("#cond-tabs");
    if (!spec || !host || !tabs) return;

    const deltas = {};
    Object.entries(M.conditions.matched || {}).forEach(([, g]) =>
      (g.comparisons || []).forEach((c) => (deltas[c.case] = c.delta_psnr_db))
    );

    let cur = 0;
    spec.scenes.forEach((sc, k) => {
      const b = el("button", k ? "" : "active", sc.label);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.addEventListener("click", () => { cur = k; draw(); });
      tabs.append(b);
    });

    function draw() {
      const sc = spec.scenes[cur];
      $$("button", tabs).forEach((b, j) => b.classList.toggle("active", j === cur));
      host.replaceChildren();
      spec.conditions.forEach((cd) => {
        const id = cd.base ? `${sc.stem}-full-cfg1` : `${sc.stem}-${cd.key}-cfg1`;
        const c = condById[id];
        if (!c) return;
        const cell = el("div", "cond-cell" + (cd.base ? " base" : ""));
        const d = deltas[id];
        cell.innerHTML =
          `<div class="shot">` +
          (cd.base ? `<span class="base-pill">${spec.baseLabel}</span>` : "") +
          `<img src="assets/conditions/${id}/poster.webp" alt="" loading="lazy" decoding="async" width="648" height="360">` +
          `<video muted loop playsinline preload="none" data-src="assets/conditions/${id}/generated.mp4"></video>` +
          `</div><h4>${cd.label}</h4>` +
          `<p class="delta">${
            cd.base
              ? `PSNR <b>${num(c.psnr, 2)} dB</b>`
              : `${num(c.psnr, 2)} dB · <b class="${d > 0 ? "up" : "down"}">${d > 0 ? "+" : ""}${num(d, 2)}</b> ${spec.deltaSuffix}`
          }</p>`;
        host.append(cell);
        autoplay($("video", cell), cell);
      });
      condChart();
    }

    function condChart() {
      const ch = $("#cond-chart");
      if (!ch) return;
      const rows = spec.conditions
        .map((cd) => {
          const g = M.conditions.groups[cd.group];
          if (!g || g.mean_psnr_db == null) return null;
          return {
            label: cd.label,
            sub: `${g.cases} ${g.cases === 1 && spec.casesWord === "windows" ? "window" : spec.casesWord}`,
            value: g.mean_psnr_db,
            color: cd.base ? "var(--render)" : "var(--geo)",
            strong: !!cd.base,
            tip: `<b>${g.mean_psnr_db.toFixed(2)} dB</b> mean PSNR over ${g.cases} ${spec.casesWord}`,
          };
        })
        .filter(Boolean);
      hbars(ch, { rows, max: 20, ticks: [0, 5, 10, 15, 20], tickSuffix: " dB", labelW: 250, fmt: (v) => v.toFixed(2) + " dB" });
    }
    draw();
  }

  /* ---------------- bidirectional group chart ---------------- */
  function groupChart() {
    const host = $("#group-chart");
    if (!host || !SITE.groupChart) return;
    const spec = SITE.groupChart;
    const rows = spec.groups
      .map((g) => {
        const d = M.conditions.groups[g.key];
        if (!d) return null;
        return {
          label: g.label,
          sub: `${d.cases} ${spec.casesWord}`,
          value: d.mean_psnr_db,
          color: g.color,
          tip: d.mean_psnr_db == null
            ? `${g.label} · ${spec.noGt}`
            : `<b>${d.mean_psnr_db.toFixed(2)} dB</b> mean PSNR · ${d.cases} ${spec.casesWord}`,
        };
      })
      .filter(Boolean);
    hbars(host, { rows, max: 25, ticks: [0, 5, 10, 15, 20, 25], tickSuffix: " dB", labelW: 300, rowHeight: 42, fmt: (v) => v.toFixed(2) + " dB" });
  }

  /* ---------------- evaluation table ---------------- */
  function evalTable() {
    const body = $("#eval-body");
    if (!body) return;
    const t = SITE.evalTable || {};
    const labels = SITE.caseLabels || {};
    const groups = {};
    M.conditions.cases
      .filter((c) => c.cfg === 5 && c.psnr != null)
      .forEach((c) => (groups[c.group] = groups[c.group] || []).push(c));

    const html = [];
    Object.entries(groups).forEach(([g, cs]) => {
      const gl = (t.groups || {})[g] || g;
      html.push(`<tr class="group"><td colspan="6">${gl}</td></tr>`);
      cs.forEach((c) => {
        const lab = (t.cases || {})[c.id] || c.label;
        html.push(
          `<tr><td class="l">${lab}</td>` +
            `<td class="l"><code>${c.id}</code></td>` +
            `<td>${c.psnr == null ? `<span class="na">${t.noGt || "—"}</span>` : c.psnr.toFixed(2)}</td>` +
            `<td>${c.rgbMae == null ? '<span class="na">—</span>' : c.rgbMae.toFixed(4)}</td>` +
            `<td>${c.validGeometry == null ? '<span class="na">—</span>' : (c.validGeometry * 100).toFixed(1) + "%"}</td>` +
            `<td>${c.promptTokens ?? '<span class="na">—</span>'}</td></tr>`
        );
      });
    });
    body.innerHTML = html.join("");
  }

  /* ---------------- bibtex copy ---------------- */
  function bib() {
    const btn = $("#copy-bib");
    if (!btn) return;
    const label = btn.textContent;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("#bibtex").textContent.trim());
        btn.textContent = btn.dataset.done || "Copied";
        setTimeout(() => (btn.textContent = label), 1600);
      } catch {
        btn.textContent = btn.dataset.fail || "Select and copy";
      }
    });
  }

  /* ---------------- stats from data ---------------- */
  function liveStats() {
    $$("[data-stat]").forEach((n) => {
      const key = n.dataset.stat;
      const cs = M.showcase.cases;
      const cd = M.conditions.cases;
      const v = {
        cases: cs.length,
        frames: cs.reduce((a, c) => a + c.frames, 0).toLocaleString("en-US"),
        seconds: Math.round(cs.reduce((a, c) => a + c.seconds, 0)),
        evalCases: cd.length,
        evalCfg5: cd.filter((c) => c.cfg === 5 && c.psnr != null).length,
        evalCfg1: cd.filter((c) => c.cfg === 1).length,
        domains: new Set(cs.map((c) => c.domainEn)).size,
      }[key];
      if (v != null) n.textContent = v;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.classList.add("js");
    liveStats();
    hero();
    figures();
    switchers();
    caseRows();
    caseDialog();
    compares();
    keyframeGrid();
    throughput();
    fidelity();
    conditions();
    groupChart();
    evalTable();
    bib();
    reveal();
  });
})();
