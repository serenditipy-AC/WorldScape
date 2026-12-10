/* WorldScape 3.0 project page behaviour.
   No framework, no CDN. All copy lives in data/site-data.js (window.SITE);
   this file only wires up behaviour. */
(() => {
  "use strict";

  const SITE = window.SITE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clip = (id) => `assets/clips/${id}`;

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

  /* ---------------- video helpers ---------------- */
  /* Sources are attached on first need, so the page costs only posters until
     something scrolls into view. */
  function arm(v) {
    if (!v || v.dataset.armed) return;
    if (v.dataset.poster) v.poster = v.dataset.poster;
    if (v.dataset.src) v.src = v.dataset.src;
    v.dataset.armed = "1";
  }
  function play(v) {
    arm(v);
    if (v.paused) v.play().catch(() => {});
  }
  function video(id, cls) {
    const v = el("video", cls);
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.preload = "none";
    v.dataset.src = clip(id) + ".mp4";
    v.dataset.poster = clip(id) + ".webp";
    return v;
  }

  /* ---------------- hero ring ----------------
     Twelve clips on an elliptical ring, three per scene type. The trio of the
     active type sits at the front; the ring turns to the next trio on a timer,
     by tab, arrow, key or drag. Cards always face the viewer: depth only sets
     their scale, height and opacity. Clips at the back are paused. */
  function hero() {
    const groups = SITE.hero || [];
    const ring = $("#ring");
    const stage = $("#ring-stage");
    const tabs = $("#hero-tabs");
    if (!ring || !stage || !groups.length) return;

    const cards = [];
    groups.forEach((g, gi) => g.clips.forEach((c) => cards.push({ ...c, g: gi })));
    const N = cards.length;
    const M = groups[0].clips.length;   // clips brought to the front together
    const STEP = (2 * Math.PI) / N;
    const DWELL = 6500;   // ms a trio holds the front
    const TURN = 1250;    // ms to turn to the next trio

    const S0 = 0.42, S1 = 0.6;   // scale = S0 + S1·depth, capped at 1
    let cw = 380, ch = 211, RX = 530, RY = 220;
    let base = 0;         // ring angle; card k sits at base + k·STEP
    let active = 0;       // group at the front
    let anim = null;      // { from, to, t0, ms }
    let dwell = 0, last = 0;
    let hovering = false, visible = true, dragging = false;

    cards.forEach((c, k) => {
      const card = el("div", "ring-card");
      card.dataset.k = k;
      const v = video(c.id);
      card.append(v, el("span", "ring-title", c.title));
      card.addEventListener("click", () => {
        if (moved) return;
        if (c.g !== active) go(c.g);
      });
      stage.append(card);
      c.card = card;
      c.v = v;
    });

    const tabBtns = groups.map((g, gi) => {
      const b = el("button", "", `<span class="t">${g.tab}</span><span class="fill"></span>`);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.addEventListener("click", () => go(gi));
      tabs && tabs.append(b);
      return b;
    });

    /* angle that puts the whole front row of the active type at the front */
    const targetFor = (gi) => -((M - 1) / 2) * STEP - gi * M * STEP;
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const wrap = (a) => {
      a %= 2 * Math.PI;
      if (a > Math.PI) a -= 2 * Math.PI;
      if (a < -Math.PI) a += 2 * Math.PI;
      return a;
    };

    function measure() {
      const w = ring.clientWidth;
      const gap = w < 620 ? 10 : 24;
      /* Back out the card width that makes the M front cards span the widest
         row the view can hold. The front row's chord across the ring is
         2·cos(STEP/2)·(cw+gap), plus the half-widths of its two end cards. */
      const room = Math.min(w, 1140) - 8;
      const sSide = Math.min(1, S0 + S1 * (1 + Math.cos(STEP)) / 2);
      const chord = 2 * Math.cos(STEP / 2);
      cw = Math.min(360, (room - chord * gap) / (chord + sSide));
      ch = cw * (480 / 864);
      RX = (cw + gap) / (2 * Math.sin(STEP / 2));
      RY = ch * (w < 620 ? 0.95 : 1.05);
      /* highest card once the ring is at rest: the one furthest back */
      const rest = targetFor(0);
      let rise = 0;
      for (let k = 0; k < N; k++) {
        const d = (1 + Math.cos(rest + k * STEP)) / 2;
        rise = Math.max(rise, (1 - d) * RY + 0.5 * ch * Math.min(1, S0 + S1 * d));
      }
      const cy = rise + 10;
      ring.style.setProperty("--cw", cw.toFixed(1) + "px");
      ring.style.setProperty("--gap", gap + "px");
      ring.style.setProperty("--cy", Math.round(cy) + "px");
      ring.style.setProperty("--spread", Math.round(RX * Math.sin(STEP) + 0.5 * cw * sSide) + "px");
      stage.style.height = Math.round(cy + ch / 2 + 34) + "px";
      layout();
    }

    function layout() {
      cards.forEach((c, k) => {
        const a = base + k * STEP;
        const z = Math.cos(a);
        const d = (1 + z) / 2;                              // 1 front … 0 back
        const s = Math.min(1, S0 + S1 * d);
        const x = RX * Math.sin(a);
        const y = -(1 - d) * RY;
        const st = c.card.style;
        st.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${s.toFixed(4)})`;
        st.zIndex = String(Math.round(d * 100));
        st.opacity = (0.46 + 0.54 * Math.pow(d, 1.25)).toFixed(3);
        c.card.classList.toggle("front", d > 0.9);
        c.front = d > 0.5;   // only the front row and its neighbours keep playing
      });
      syncVideos();
    }

    function syncVideos() {
      cards.forEach((c) => {
        if (visible && c.front && !reduced) play(c.v);
        else {
          if (c.front) arm(c.v);
          c.v.pause();
        }
      });
    }

    function setActive(gi, first) {
      active = gi;
      dwell = 0;
      tabBtns.forEach((b, j) => {
        b.classList.toggle("active", j === gi);
        b.setAttribute("aria-selected", j === gi ? "true" : "false");
        $(".fill", b).style.transform = "scaleX(0)";
      });
      ring.setAttribute("aria-label", `Rendered rollouts: ${groups[gi].label}`);
    }

    function go(gi, forward) {
      gi = (gi + groups.length) % groups.length;
      const to = targetFor(gi);
      /* forward = always turn left (the auto-advance direction); otherwise
         take the shorter way round */
      let delta = wrap(to - base);
      if (forward && delta > 0) delta -= 2 * Math.PI;
      if (gi !== active) setActive(gi);
      if (reduced) { base = to; layout(); return; }
      anim = { from: base, to: base + delta, t0: performance.now(), ms: TURN };
    }

    function frame(now) {
      requestAnimationFrame(frame);
      const dt = last ? Math.min(100, now - last) : 0;
      last = now;
      if (anim) {
        const t = Math.min(1, (now - anim.t0) / anim.ms);
        base = anim.from + (anim.to - anim.from) * ease(t);
        layout();
        if (t >= 1) { anim = null; base = wrap(base); }
        return;
      }
      if (reduced || !visible || hovering || dragging || document.hidden) return;
      dwell += dt;
      const f = $(".fill", tabBtns[active]);
      if (f) f.style.transform = `scaleX(${Math.min(1, dwell / DWELL).toFixed(4)})`;
      if (dwell >= DWELL) go(active + 1, true);
    }

    /* drag to turn; release snaps to the nearest pair */
    let x0 = null, b0 = 0, moved = false;
    ring.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest("button")) return;
      x0 = e.clientX; b0 = base; moved = false; anim = null;
    });
    window.addEventListener("pointermove", (e) => {
      if (x0 == null) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) < 6) return;
      moved = true;
      dragging = true;
      ring.classList.add("dragging");
      base = b0 - dx / RX;
      layout();
    });
    window.addEventListener("pointerup", () => {
      if (x0 == null) return;
      x0 = null;
      ring.classList.remove("dragging");
      if (!moved) return;
      dragging = false;
      /* nearest front-row centre */
      const gi = Math.round((-((M - 1) / 2) * STEP - base) / (M * STEP));
      const g = ((gi % groups.length) + groups.length) % groups.length;
      setActive(g);
      anim = { from: base, to: base + wrap(targetFor(g) - base), t0: performance.now(), ms: 650 };
      setTimeout(() => (moved = false), 0);
    });

    ring.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && (hovering = true));
    ring.addEventListener("pointerleave", () => (hovering = false));
    $("#ring-prev").addEventListener("click", () => go(active - 1));
    $("#ring-next").addEventListener("click", () => go(active + 1, true));
    ring.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") go(active - 1);
      if (e.key === "ArrowRight") go(active + 1, true);
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        syncVideos();
      }, { threshold: 0.12 }).observe(ring);
    }
    document.addEventListener("visibilitychange", syncVideos);
    let rz = 0;
    window.addEventListener("resize", () => {
      cancelAnimationFrame(rz);
      rz = requestAnimationFrame(measure);
    });

    cards.forEach((c) => arm(c.v));   // posters now; sources stay unfetched until played
    base = targetFor(0);
    setActive(0, true);
    measure();
    requestAnimationFrame(frame);
  }

  /* ---------------- cases: paged wall ----------------
     Three pages, six rows each, one page on screen. Every page holds the
     whole clip pool in a different order; the first four clips of a page are
     the big tiles, and BIG_CELLS moves them somewhere else on every page so
     the wall re-composes as you turn it. Only the current page plays. */
  const BIG_CELLS = [
    [[1, 1], [5, 4], [1, 5], [5, 1]],
    [[3, 1], [1, 3], [5, 3], [3, 5]],
    [[5, 1], [1, 2], [3, 4], [5, 5]],
  ];

  function cases() {
    const pages = SITE.casePages || [];
    const stage = $("#case-stage");
    const viewer = $("#case-viewer");
    const prev = $("#case-prev");
    const next = $("#case-next");
    const dots = $("#case-dots");
    if (!stage || !pages.length) return;

    let active = -1;
    let visible = true;
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 900));

    /* only tiles at least half on screen play, so a page costs a dozen
       decoders rather than all twenty-four */
    const onScreen = new Set();
    const seen = "IntersectionObserver" in window
      ? new IntersectionObserver((es) => {
          es.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
          sync();
        }, { threshold: 0.45 })
      : null;


    const built = pages.map((list, pi) => {
      const page = el("div", "case-page");
      page.dataset.page = pi;
      page.setAttribute("role", "group");
      page.setAttribute("aria-label", `Page ${pi + 1} of ${pages.length}`);
      const cells = BIG_CELLS[pi % BIG_CELLS.length];
      const tiles = list.map((c, i) => {
        const big = i < cells.length;
        const t = el("figure", "case-tile" + (big ? " big" : ""));
        if (big) {
          /* only the wide grid uses these; the phone layout lets tiles flow */
          t.style.setProperty("--gr", cells[i][1]);
          t.style.setProperty("--gc", cells[i][0]);
        }
        const v = video(c.id);
        v.setAttribute("aria-label", c.title);
        t.append(v, el("figcaption", "", `<b>${c.title}</b>${c.note ? `<span>${c.note}</span>` : ""}`));
        page.append(t);
        if (seen) seen.observe(v); else if (!reduced) play(v);
        return { t, v };
      });
      stage.append(page);
      return { page, tiles };
    });

    /* every page shows its poster, but only the first is fetched up front */
    built[0].tiles.forEach(({ v }) => (v.poster = v.dataset.poster));
    idle(() => built.forEach((b, i) => i && b.tiles.forEach(({ v }) => (v.poster = v.dataset.poster))));

    const dotBtns = pages.map((_, i) => {
      const b = el("button");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", `Page ${i + 1}`);
      b.addEventListener("click", () => show(i));
      dots && dots.append(b);
      return b;
    });

    function sync() {
      built.forEach((b, i) => b.tiles.forEach(({ v }) => {
        if (i === active && visible && !reduced && (!seen || onScreen.has(v))) play(v);
        else v.pause();
      }));
    }

    function show(pi) {
      pi = (pi + pages.length) % pages.length;
      if (pi === active) return;
      built.forEach((b, i) => b.page.classList.toggle("active", i === pi));
      dotBtns.forEach((d, i) => {
        d.classList.toggle("active", i === pi);
        d.setAttribute("aria-selected", i === pi ? "true" : "false");
      });
      active = pi;
      built[pi].tiles.forEach(({ v }) => arm(v));
      sync();
    }

    prev && prev.addEventListener("click", () => show(active - 1));
    next && next.addEventListener("click", () => show(active + 1));
    viewer && viewer.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(active - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); show(active + 1); }
    });

    /* swipe on touch screens; ignored when the gesture is mostly vertical */
    let x0 = null, y0 = null;
    stage.addEventListener("pointerdown", (e) => { x0 = e.clientX; y0 = e.clientY; });
    stage.addEventListener("pointerup", (e) => {
      if (x0 == null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) show(active + (dx < 0 ? 1 : -1));
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        sync();
      }, { threshold: 0.08 }).observe(stage);
    }
    document.addEventListener("visibilitychange", sync);

    show(0);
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

  /* ---------------- citation ---------------- */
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

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.classList.add("js");
    hero();
    cases();
    figures();
    bib();
    reveal();
  });
})();
