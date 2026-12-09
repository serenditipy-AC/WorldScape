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
     Eight clips on an elliptical ring, two per scene type. The pair of the
     active type sits at the front; the ring turns to the next pair on a timer,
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
    const STEP = (2 * Math.PI) / N;
    const DWELL = 6500;   // ms a pair holds the front
    const TURN = 1250;    // ms to turn to the next pair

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

    const targetFor = (gi) => -STEP / 2 - 2 * gi * STEP;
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
      cw = w < 620 ? (w - 20 - gap) / 2 : Math.min(380, (Math.min(w, 1100) - 48 - gap) / 2.15);
      ch = cw * (480 / 864);
      RX = (cw + gap) / (2 * Math.sin(STEP / 2));
      RY = ch * (w < 620 ? 0.95 : 1.05);
      /* the back pair (d ≈ 0.04) is the highest card: leave just its height */
      const top = 0.962 * RY + 0.5 * ch * (S0 + S1 * 0.038) + 10;
      ring.style.setProperty("--cw", cw.toFixed(1) + "px");
      ring.style.setProperty("--gap", gap + "px");
      ring.style.setProperty("--cy", Math.round(top) + "px");
      stage.style.height = Math.round(top + ch / 2 + 34) + "px";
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
        c.front = d > 0.3;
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

    function caption(gi, first) {
      const g = groups[gi];
      const cap = $("#hero-caption");
      const fill = () => {
        $("#hero-label").textContent = g.label;
        $("#hero-description").textContent = g.description;
      };
      if (first || reduced) return fill();
      cap.classList.add("swap");
      setTimeout(() => { fill(); cap.classList.remove("swap"); }, 220);
    }

    function setActive(gi, first) {
      active = gi;
      dwell = 0;
      tabBtns.forEach((b, j) => {
        b.classList.toggle("active", j === gi);
        b.setAttribute("aria-selected", j === gi ? "true" : "false");
        $(".fill", b).style.transform = "scaleX(0)";
      });
      caption(gi, first);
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
      /* nearest pair centre */
      const gi = Math.round((-STEP / 2 - base) / (2 * STEP));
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

  /* ---------------- case wall ----------------
     Posters and sources attach a screen ahead of the viewport; clips play
     while at least a third of them is visible. */
  function wall() {
    const host = $("#wall");
    const list = SITE.wall || [];
    if (!host || !list.length) return;

    const near = "IntersectionObserver" in window
      ? new IntersectionObserver((es) => es.forEach((e) => {
          if (e.isIntersecting) { arm(e.target); near.unobserve(e.target); }
        }), { rootMargin: "900px 0px" })
      : null;
    const seen = "IntersectionObserver" in window
      ? new IntersectionObserver((es) => es.forEach((e) => {
          if (e.isIntersecting && !reduced) play(e.target);
          else e.target.pause();
        }), { threshold: 0.34 })
      : null;

    list.forEach((c, k) => {
      const t = el("figure", "tile" + (c.big ? ` big f${c.big}` : ""));
      t.style.setProperty("--i", k);
      const v = video(c.id);
      v.setAttribute("aria-label", c.title);
      v.addEventListener("playing", () => t.classList.add("playing"), { once: true });
      t.append(v, el("figcaption", "", `<b>${c.title}</b>${c.note ? `<span>${c.note}</span>` : ""}`));
      host.append(t);
      if (near) near.observe(v); else arm(v);
      if (seen) seen.observe(v); else if (!reduced) play(v);
    });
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
    wall();
    figures();
    bib();
    reveal();
  });
})();
