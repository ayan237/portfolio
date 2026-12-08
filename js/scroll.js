/*
 * Scroll: inertial wheel scrolling, a dissolve on every block as it enters and
 * leaves the screen, a progress hairline, and a masthead that steps aside on
 * the way down. All of it is off under prefers-reduced-motion, and with
 * scripting off nothing here runs, so every block is simply visible.
 */
(() => {
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const maxScroll = () => root.scrollHeight - innerHeight;
  const mast = document.querySelector(".mast");
  const mastH = () => (mast ? mast.offsetHeight : 0);

  /* ---------- inertial scrolling, wheel and anchors only ---------- */
  let current = scrollY, target = scrollY, running = false, last = 0, ours = false;
  const smooth = () => !reduced.matches && finePointer.matches;

  function step(now) {
    const dt = Math.min(0.05, (now - (last || now)) / 1000 || 1 / 60);
    last = now;
    current += (target - current) * (1 - Math.exp(-dt * 9));
    if (Math.abs(target - current) < 0.4) current = target;
    ours = true;
    scrollTo(0, current);
    if (current !== target) requestAnimationFrame(step);
    else { running = false; last = 0; }
  }
  function glide(to) {
    target = clamp(to, 0, maxScroll());
    if (!running) { running = true; current = scrollY; requestAnimationFrame(step); }
  }

  addEventListener("wheel", (e) => {
    if (!smooth() || e.ctrlKey || e.defaultPrevented) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    // let anything that scrolls on its own take its wheel
    for (let el = e.target; el && el !== document.body; el = el.parentElement) {
      if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) return;
    }
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1;
    if (!running) target = scrollY;
    glide(target + e.deltaY * unit);
  }, { passive: false });

  // a scroll we did not make (keys, scrollbar, find-in-page) takes over
  addEventListener("scroll", () => {
    if (ours) { ours = false; return; }
    if (!running) { current = target = scrollY; }
  }, { passive: true });
  addEventListener("keydown", () => { if (running) { running = false; target = current = scrollY; } });

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = a.getAttribute("href").slice(1);
    const el = id ? document.getElementById(id) : document.body;
    if (!el) return;
    e.preventDefault();
    const top = id === "top" || !id ? 0 : el.getBoundingClientRect().top + scrollY - 24;
    if (smooth()) glide(top); else scrollTo(0, top);
    history.pushState(null, "", "#" + id);
    if (id && id !== "top") { if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); }
  });

  /* ---------- the dissolve ---------- */
  const SEL = [
    ".hero__text", ".plate",
    ".case__head", ".register tbody tr", ".evals h3", ".evals__grid > div", ".case__note",
    ".work__head", ".index > li",
    ".record h2", ".lane", ".also li",
    ".toolkit h2", ".kit > div",
    ".close__line", ".close__mail", ".close__cols > div",
  ].join(",");
  const blocks = [...document.querySelectorAll(SEL)].map((el) => ({ el, hero: !!el.closest(".hero"), s: "" }));

  function dissolve() {
    const vh = innerHeight, off = reduced.matches;
    for (const b of blocks) {
      if (off) { if (b.s) { b.el.style.opacity = b.el.style.filter = b.el.style.transform = ""; b.s = ""; } continue; }
      const r = b.el.getBoundingClientRect();
      if (r.bottom < -40 || r.top > vh + 40) continue;
      // in: from the bottom edge up through the lowest 16% of the screen
      const enter = b.hero ? 1 : clamp((vh - r.top) / (vh * 0.16), 0, 1);
      // out: as the block's foot rises through the top 20% (under the masthead)
      const exit = clamp((r.bottom - mastH() * 0.5) / (vh * 0.2), 0, 1);
      const e = enter * enter * (3 - 2 * enter), x = exit * exit * (3 - 2 * exit);
      const o = e * x;
      const blur = (1 - o) * 10;
      const y = (1 - e) * 28 - (1 - x) * 18;
      const s = o.toFixed(3) + "|" + y.toFixed(1);
      if (s === b.s) continue;
      b.s = s;
      b.el.style.opacity = o >= 0.999 ? "" : o.toFixed(3);
      b.el.style.filter = blur < 0.05 ? "" : `blur(${blur.toFixed(2)}px)`;
      b.el.style.transform = Math.abs(y) < 0.1 ? "" : `translate3d(0, ${y.toFixed(1)}px, 0)`;
    }
  }

  /* ---------- progress hairline and the masthead ---------- */
  const bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.prepend(bar);
  let lastY = scrollY;

  function chrome() {
    const y = scrollY, p = maxScroll() > 0 ? y / maxScroll() : 0;
    bar.style.transform = `scaleX(${p.toFixed(4)})`;
    if (mast) {
      const down = y > lastY + 2, up = y < lastY - 2;
      if (y < mastH() * 2) mast.classList.remove("is-away");
      else if (down) mast.classList.add("is-away");
      else if (up) mast.classList.remove("is-away");
      mast.classList.toggle("is-floating", y > 8);
    }
    lastY = y;
  }

  let queued = false;
  const frame = () => { queued = false; dissolve(); chrome(); };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  reduced.addEventListener?.("change", queue);
  if (mast) mast.addEventListener("focusin", () => mast.classList.remove("is-away"));
  root.classList.add("has-scroll-fx");
  frame();
})();
