"use client";

import { useEffect, useRef, useState } from "react";

const IMAGE_BASE = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F";

const LOOKS = [
  { id: 0, name: "Lilac Hour", slug: "lilac-hour", hash: "hf_20261130_145944_db0bbe9c-f874-496c-bbf4-a141e71a5863.png", items: [
    { id: "lilac-hour-1", name: "Haze Square Frame", price: 189, type: "Luma Optics" },
    { id: "lilac-hour-2", name: "Tinted Lens Upgrade", price: 59, type: "Luma Optics" },
    { id: "lilac-hour-3", name: "Leather Frame Case", price: 45, type: "Luma Optics" }], bundle: { was: 293, now: 263.7 } },
  { id: 1, name: "Noir Gallery", slug: "noir-gallery", hash: "hf_20261130_145947_f55f38c4-1f1c-44a1-8b1e-47f837bb34ed.png", items: [
    { id: "noir-gallery-1", name: "Noir Cat-Eye", price: 169, type: "Luma Optics" },
    { id: "noir-gallery-2", name: "Polarised Lens", price: 69, type: "Luma Optics" },
    { id: "noir-gallery-3", name: "Silk Glasses Chain", price: 39, type: "Luma Optics" }], bundle: { was: 277, now: 249.3 } },
  { id: 2, name: "Soft Grey", slug: "soft-grey", hash: "hf_20261130_145952_e684ba24-75b7-42b7-a025-7f00056b9542.png", items: [
    { id: "soft-grey-1", name: "Wire Round Frame", price: 149, type: "Luma Optics" },
    { id: "soft-grey-2", name: "Blue-Light Lens", price: 49, type: "Luma Optics" },
    { id: "soft-grey-3", name: "Microfibre Pouch", price: 19, type: "Luma Optics" }], bundle: { was: 217, now: 195.3 } },
  { id: 3, name: "Lavender Desk", slug: "lavender-desk", hash: "hf_20261130_145955_6b4a87f6-7932-4627-bd7b-a5ba70900f3a.png", items: [
    { id: "lavender-desk-1", name: "Gold Oval Frame", price: 179, type: "Luma Optics" },
    { id: "lavender-desk-2", name: "Lens Care Spray", price: 15, type: "Luma Optics" },
    { id: "lavender-desk-3", name: "Pearl Glasses Chain", price: 49, type: "Luma Optics" }], bundle: { was: 243, now: 218.7 } },
  { id: 4, name: "Night Shift", slug: "night-shift", hash: "hf_20261130_145959_f17e8786-cac6-4c55-bc7a-ac11ed712366.png", items: [
    { id: "night-shift-1", name: "Shade Rectangle", price: 159, type: "Luma Optics" },
    { id: "night-shift-2", name: "Gradient Lens", price: 59, type: "Luma Optics" },
    { id: "night-shift-3", name: "Hard Shell Case", price: 35, type: "Luma Optics" }], bundle: { was: 253, now: 227.7 } },
  { id: 5, name: "Cloud Knit", slug: "cloud-knit", hash: "hf_20261130_150002_af9223d3-e3ae-4bbc-bf9e-673cb0275a60.png", items: [
    { id: "cloud-knit-1", name: "Crystal Round Frame", price: 169, type: "Luma Optics" },
    { id: "cloud-knit-2", name: "Clear Lens Kit", price: 49, type: "Luma Optics" },
    { id: "cloud-knit-3", name: "Lilac Cleaning Kit", price: 25, type: "Luma Optics" }], bundle: { was: 243, now: 218.7 } },
];

const PIN_POSITIONS: [string, string][] = [["50%", "11%"], ["50%", "40%"], ["48%", "72%"]];

function imageUrl(hash: string, width: number) { return `${IMAGE_BASE}${hash}&w=${width}&q=85`; }

export default function RunwayCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const stateRef = useRef({ index: 0, target: 0, cur: -1.15, vel: 0 });
  const rafRef = useRef<number | null>(null);
  const bodiesRef = useRef<HTMLElement[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  // Phase 3 refs (no per-frame setState — spec mapping rule 2)
  const playingRef = useRef(false);
  const engagedRef = useRef(false);
  const panelHoverRef = useRef(false);
  const visibleRef = useRef(false);
  const reducedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Apply ring transform to all bodies
  const renderRing = (cur: number, still: boolean) => {
    const stage = stageRef.current;
    if (!stage || bodiesRef.current.length === 0) return;

    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const isRing = W >= 750;
    const fs = isRing ? 1.08 : 1;

    // Model height (spec 7.2)
    const modelH = isRing ? Math.max(200, Math.round((H - 34 - 18) / 1.08)) : Math.max(200, Math.round(H - 24 - 18));
    stage.style.setProperty("--rw-model-h", `${modelH}px`);
    stage.style.setProperty("--rw-fs", fs.toString());

    const cx = 0.5 * W;
    const R = 0.62 * W;
    const P = 1.65 * W;
    const floor = H - 34;
    const horizon = 0.36 * H;
    const step = (2 * Math.PI) / 12;

    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

    bodiesRef.current.forEach((el, a) => {
      let phi = ((a - cur) * step) % (2 * Math.PI);
      if (phi <= -Math.PI) phi += 2 * Math.PI;
      if (phi > Math.PI) phi -= 2 * Math.PI;

      const z = R * (1 - Math.cos(phi));
      const persp = P / (P + z);
      const sl = Math.abs(phi) / step;
      const scale = persp * (1 + (fs - 1) * clamp(1 - sl, 0, 1));
      const x = cx + R * Math.sin(phi) * persp;
      const feet = horizon + (floor - horizon) * persp;
      const bottom = H - feet;
      const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
      let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);

      if (still && sl < 0.02) opacity = 0;

      const w = el.offsetWidth || modelH * 0.5625;
      if (x + (w * scale) / 2 < -4 || x - (w * scale) / 2 > W + 4) opacity = 0;

      el.style.transform = `translate3d(${x.toFixed(1)}px, ${(-bottom).toFixed(1)}px, 0) translateX(-50%) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(scale * 1000));
      el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
      el.style.pointerEvents = opacity < 0.5 ? "none" : "";
      const b = Math.round(blur * 10) / 10;
      el.style.filter = b > 0.05 ? `blur(${b}px)` : "";
    });
  };

  // Spring animation loop
  const animate = () => {
    const s = stateRef.current;
    const K = 95, C = 19.5;
    let lastTime = performance.now();

    const step = (now: number) => {
      let dt = Math.min((now - lastTime) / 1000, 0.034);
      lastTime = now;
      if (dt <= 0) dt = 1 / 60;

      // 3 sub-steps
      for (let i = 0; i < 3; i++) {
        const acc = -K * (s.cur - s.target) - C * s.vel;
        const h = dt / 3;
        s.vel += acc * h;
        s.cur += s.vel * h;
      }

      const settled = Math.abs(s.cur - s.target) <= 0.0005 && Math.abs(s.vel) <= 0.0005;
      if (settled) {
        s.cur = s.target;
        s.vel = 0;
      }

      const still = settled;
      renderRing(s.cur, still);

      const section = sectionRef.current;
      if (section) {
        if (still) section.classList.add("rw--still");
        else section.classList.remove("rw--still");
      }

      if (!settled) rafRef.current = requestAnimationFrame(step);
      else rafRef.current = null;
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const kick = () => {
    if (rafRef.current !== null) return;
    animate();
  };

  // Measure and render on mount + resize
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    // Collect bodies
    bodiesRef.current = Array.from(section.querySelectorAll<HTMLElement>("[data-rw-model]"));

    // Set tokens
    const tokens: Record<string, string> = {
      "--rw-c-stage": "#F1EEF7", "--rw-c-panel": "#FFFFFF", "--rw-c-text": "#1B1A1F", "--rw-c-muted": "#6C6878",
      "--rw-c-accent": "#1B1A1F", "--rw-c-on-accent": "#FFFFFF", "--rw-c-line": "#D9D3E6", "--rw-tick-accent": "#A99BD0",
      "--rw-card": "#EEEDF2", "--rw-hf": "Helvetica, Arial, sans-serif", "--rw-hw": "400",
      "--rw-h-d": "46px", "--rw-h-m": "24px", "--rw-sub-d": "12px", "--rw-sub-m": "12px",
      "--rw-chip-d": "17px", "--rw-chip-m": "18px", "--rw-ph-d": "18px", "--rw-ph-m": "16px",
      "--rw-pt-size-d": "13px", "--rw-pt-size-m": "12px", "--rw-price-d": "12px", "--rw-price-m": "12px",
      "--rw-opt-d": "11px", "--rw-opt-m": "11px", "--rw-total-d": "16px", "--rw-total-m": "16px",
      "--rw-thumb-d": "92px", "--rw-thumb-m": "62px", "--rw-panel-w": "380px", "--rw-panel-pad-d": "32px",
      "--rw-speed": "5s", "--rw-ax": "40%", "--rw-btn-radius": "0px", "--rw-pill-radius": "30px", "--rw-add-radius": "20px",
      "--rw-ease": "cubic-bezier(.16, 1, .3, 1)", "--rw-ease-silk": "cubic-bezier(.65, 0, .35, 1)",
      "--rw-ease-spring": "cubic-bezier(.34, 1.56, .64, 1)", "--rw-ease-sheet": "cubic-bezier(.32, .72, 0, 1)", "--rw-pin-base": ".15s",
    };
    Object.entries(tokens).forEach(([k, v]) => section.style.setProperty(k, v));

    section.classList.add("rw--js");

    // Image decode → fade in
    const imgs = Array.from(section.querySelectorAll<HTMLImageElement>("img[data-model-image]"));
    const onDecoded = (img: HTMLImageElement) => img.classList.add("is-decoded");
    imgs.forEach((img) => {
      if (img.complete && img.naturalWidth) onDecoded(img);
      img.addEventListener("load", () => onDecoded(img));
    });

    // Intro reveal
    const io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            section.classList.add("is-revealed");
            kick();
          })
        );
      }
    }, { threshold: 0, rootMargin: "0px 0px -22% 0px" });
    io.observe(section);

    // Resize handler
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => renderRing(stateRef.current.cur, Math.abs(stateRef.current.cur - stateRef.current.target) < 0.001), 120);
    };
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(stage);

    // Initial render
    renderRing(stateRef.current.cur, false);

    return () => {
      io.disconnect();
      window.removeEventListener("resize", onResize);
      if (resizeTimer) clearTimeout(resizeTimer);
      ro.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      imgs.forEach((img) => img.replaceWith(img.cloneNode(true)));
    };
  }, []);

  // Autoplay (spec 8.5 - 5s per look)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let timer: ReturnType<typeof setTimeout> | null = null;

    const restart = () => {
      // Clear existing timer
      if (timer) clearTimeout(timer);

      // Remove is-run from all ticks
      const ticks = section.querySelectorAll<HTMLElement>("[data-rw-tick]");
      ticks.forEach((t) => t.classList.remove("is-run"));

      // Add is-run to current tick
      const currentTick = ticks[index];
      if (currentTick) {
        void currentTick.offsetHeight; // force reflow
        currentTick.classList.add("is-run");
      }

      // Set new timer (5s)
      timer = setTimeout(() => {
        if (document.hidden) { restart(); return; }
        // Advance to next look
        const nextIndex = (index + 1) % LOOKS.length;
        setIndex(nextIndex);
        const s = stateRef.current;
        s.target = Math.round(s.target) + 1;
        restart(); // restart for next cycle
      }, 5000);
    };

    // Start autoplay if section has autoplay enabled
    if (section.dataset.autoplay === "true") {
      restart();
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [index]);

  const goTo = (i: number) => {
    const s = stateRef.current;
    const n = LOOKS.length;
    let d = ((i - s.index) % n + n) % n;
    if (d > n / 2) d -= n;
    s.target = Math.round(s.target) + d;
    s.index = ((s.target % n) + n) % n;
    setIndex(s.index);
    sectionRef.current?.classList.remove("rw--still");
    kick();
  };

  const next = () => {
    const s = stateRef.current;
    s.target = Math.round(s.target) + 1;
    s.index = ((s.target % LOOKS.length) + LOOKS.length) % LOOKS.length;
    setIndex(s.index);
    sectionRef.current?.classList.remove("rw--still");
    kick();
  };

  const prev = () => {
    const s = stateRef.current;
    s.target = Math.round(s.target) - 1;
    s.index = ((s.target % LOOKS.length) + LOOKS.length) % LOOKS.length;
    setIndex(s.index);
    sectionRef.current?.classList.remove("rw--still");
    kick();
  };

  return (
    <section
      ref={sectionRef}
      className="rw rw--add-icon rw--popup rw--list has-dividers has-border"
      data-feel="balanced"
      data-blur="true"
      data-mblur="true"
      data-style="ring"
      data-mstyle="classic"
      data-fit="true"
      data-height-mode="original"
      data-height-vh="100"
      data-mheight-mode="custom"
      data-mheight-vh="109"
      data-reflect="false"
      data-autoplay="true"
      data-speed="5000"
      data-after-add="stay"
      data-bundle-code=""
      data-msg-choose="Pick a fit for: [items]"
      data-msg-error="Couldn’t add to bag. Please try again."
      data-msg-soldout="Sold out"
    >
      <div className="rw__sticky">
        <header className="rw__head">
          <div className="rw__intro">
            <h2 className="rw__title">Try the Frames.</h2>
            <p className="rw__sub">Six frames, styled on six faces. Tap a pin to see the piece.</p>
          </div>
          <span className="rw__sr" aria-live="polite" aria-atomic="true" data-rw-live>
            Look {index + 1}: {LOOKS[index].name}
          </span>
        </header>

        <div ref={stageRef} className="rw__stage" data-rw-stage tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Try the Frames. — use arrow keys or swipe to change look">
          <div className="rw__actors" data-rw-actors>
            {[...LOOKS, ...LOOKS].map((look, a) => (
              <div key={`${look.id}-${a}`} className="rw__model" data-rw-model data-index={a} aria-hidden="true">
                <span className="rw__shadow" />
                <div className="rw__figure">
                  <div className="rw__art">
                    <img src={imageUrl(look.hash, 640)} srcSet={`${imageUrl(look.hash, 640)} 640w, ${imageUrl(look.hash, 1080)} 1080w`} sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading={a < 6 ? "eager" : "lazy"} decoding="async" width={1100} height={1956} draggable={false} data-model-image alt={look.name} crossOrigin="anonymous" />
                    <button className="rw__hit" data-rw-go={a} aria-label={`Look ${(a % 6) + 1}: ${look.name}`} tabIndex={-1} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rw__heroes" data-rw-heroes>
            {LOOKS.map((look, i) => (
              <div key={look.id} className={`rw__hero ${i === index ? "is-on" : ""}`} data-rw-hero data-index={i} data-name={look.name} data-label={`Look ${i + 1}: ${look.name}`} data-probe={imageUrl(look.hash, 640)} aria-hidden={i !== index}>
                <div className="rw__morph">
                  <span className="rw__shadow" />
                  <div className="rw__figure">
                    <div className="rw__art">
                      <img src={imageUrl(look.hash, 640)} srcSet={`${imageUrl(look.hash, 640)} 640w, ${imageUrl(look.hash, 1080)} 1080w`} sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" width={1100} height={1956} draggable={false} data-model-image alt={look.name} crossOrigin="anonymous" />
                      <button className="rw__zoom" data-rw-zoom aria-label={`View look: ${look.name}`} tabIndex={i === index ? 0 : -1} />
                      <div className="rw__pins">
                        {look.items.map((item, n) => (
                          <button key={item.id} className="rw__pin" data-rw-pin={n + 1} data-tip={item.name} aria-label={`${n + 1}: ${item.name}`} tabIndex={-1} style={{ left: PIN_POSITIONS[n][0], top: PIN_POSITIONS[n][1], "--pi": n + 1 } as React.CSSProperties}>
                            <span className="rw__pin-dot">{n + 1}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <span className="rw__sweep" />
          <span className="rw__cursor" data-rw-cursor>
            <span className="rw__cursor-in">
              <span className="rw__cursor-label rw__cursor-drag">Drag</span>
              <span className="rw__cursor-label rw__cursor-view">View</span>
            </span>
          </span>
          <span className="rw__walk"><span className="rw__walk-line" /></span>
        </div>

        <div className="rw__controls">
          <button className="rw__icon" data-rw-prev aria-label="Previous look" onClick={prev}>
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M25 7H1M7 1L1 7l6 6" /></svg>
          </button>
          <div className="rw__ticks">
            {LOOKS.map((look, i) => (
              <button key={look.id} className={`rw__tick ${i === index ? "is-current is-run" : ""} ${i < index ? "is-past" : ""}`} data-rw-tick={i} onClick={() => goTo(i)} aria-current={i === index ? "true" : "false"} aria-label={`Look ${i + 1}: ${look.name}`}>
                <span className="rw__tick-bar" />
                <span className="rw__tick-label">0{i + 1}<span className="rw__tick-name">&nbsp;&nbsp;{look.name}</span></span>
              </button>
            ))}
          </div>
          <button className="rw__icon rw__auto" data-rw-auto aria-pressed="false" aria-label="Autoplay">
            <svg className="rw__play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z" /></svg>
            <svg className="rw__pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z" /></svg>
          </button>
          <button className="rw__icon" data-rw-next aria-label="Next look" onClick={next}>
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M1 7h24M19 1l6 6-6 6" /></svg>
          </button>
        </div>
      </div>

      <div className="rw__panel has-rule">
        <div className="rw__panel-inner">
          <header className="rw__panel-head">
            <h3 className="rw__panel-title">In this look</h3>
            <span className="rw__label" data-rw-pieces>3 pieces</span>
          </header>

          {LOOKS.map((look, li) => (
            <div key={look.id} className={`rw__look-panel ${li === index ? "is-in" : ""}`} data-rw-panel={li} hidden={li !== index}>
              <div className="rw__mhead"><span className="rw__mhead-title">{look.name}</span><span className="rw__label">3 pieces</span></div>
              <ul className="rw__items" role="list">
                {look.items.map((item, n) => (
                  <li key={item.id} className="rw__item" data-rw-card={n + 1} data-title={item.name} style={{ "--i": n + 1 } as React.CSSProperties}>
                    <a className="rw__media" href={`#look-${li + 1}-${n + 1}`} tabIndex={-1} aria-hidden="true">
                      <span className="rw__cell" style={{ backgroundImage: `url(${imageUrl(look.hash, 640)})`, backgroundSize: "300% 300%", backgroundPosition: `${n * 50}% 0%` }} />
                      <span className="rw__num">{n + 1}</span>
                    </a>
                    <div className="rw__info">
                      <span className="rw__type">{item.type}</span>
                      <a className="rw__name" href={`#look-${li + 1}-${n + 1}`}>{item.name}</a>
                      <span className="rw__price"><span>${item.price.toFixed(2)}</span></span>
                    </div>
                    <button className="rw__add" data-rw-add aria-expanded="false" aria-controls={`Picker-look-${look.slug}-${n + 1}`} aria-label={`Add to bag: ${item.name}`} data-added-label={`Added to bag: ${item.name}`}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v16M4 12h16" /></svg>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="rw__bundle has-rule">
                <p className="rw__msg" data-rw-msg role="status" aria-live="polite" />
                <div className="rw__bundle-row">
                  <div className="rw__bundle-copy"><span className="rw__bundle-title">Complete the look</span><span className="rw__bundle-note">Bundle all 3 and save 10%</span></div>
                  <div className="rw__bundle-price"><s>${look.bundle.was.toFixed(2)}</s><strong>${look.bundle.now.toFixed(2)}</strong></div>
                </div>
                <button className="rw__cta" data-rw-all>
                  <span className="rw__cta-add">Add full look to bag</span>
                  <span className="rw__cta-m">Add full look — ${look.bundle.now.toFixed(2)}</span>
                  <span className="rw__cta-done" hidden>Full look in your bag</span>
                  <svg width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M1 7h24M19 1l6 6-6 6" /></svg>
                </button>
              </div>
              <template data-rw-pieces-text>3 pieces</template>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
