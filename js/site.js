/*
 * The page's side of the Hairline figure: it mounts js/corrosion.js into the
 * hero plate the way the Hairline bench does, wires the spread slider, mirrors
 * the read-out onto the tier legend, and plays one unseen lap when the plate
 * first comes into view. Also: the record chart draws its bars once.
 */
(() => {
  const $ = (id) => document.getElementById(id);
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  let mounted = false;
  window.hairline = (figure) => {
    if (mounted) return;
    mounted = true;
    const stage = $("stage"), slider = $("radius"), out = $("radius-out"), readEl = $("read");
    const tiers = document.querySelectorAll(".tiers li");
    const [lo, mid, hi] = figure.range;
    const at = (i) => Math.round((i <= 0.5 ? lo + (i / 0.5) * (mid - lo) : mid + ((i - 0.5) / 0.5) * (hi - mid)) * 10) / 10;

    HL.inject(document);
    stage.setAttribute("data-hairline", figure.name);
    stage.setAttribute("role", "img");
    stage.setAttribute("aria-label", figure.means);
    const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);

    const show = (text) => {
      const m = /^(\d+)% (\w+)$/.exec(text || "");
      readEl.textContent = m ? `${m[1]}% affected, ${m[2]}` : "Move across the plate";
      tiers.forEach((li) => li.classList.toggle("is-on", !!m && li.dataset.tier === m[2]));
    };
    let text = "";
    const read = {
      get textContent() { return text; },
      set textContent(v) { text = v == null ? "" : String(v); show(text); },
    };

    const handle = figure.mount({ stage, svg, read }, at(Number(slider.value)));
    const label = () => { out.textContent = `${at(Number(slider.value))} cells`; };
    label();
    slider.addEventListener("input", () => { label(); handle.set(at(Number(slider.value))); });

    // one lap of the unseen pointer, the first time the plate is on screen
    if (!reduced() && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const stops = figure.tour || HL.LAP;
        const lap = HL.tour(stage, stops, (i) => { if (i === stops.length - 1) lap.stop(); });
      }, { threshold: 0.6 });
      io.observe(stage);
    }
  };

  // the record: bars draw from their left tick once
  const chart = document.querySelector(".chart");
  if (chart) {
    if (reduced() || !("IntersectionObserver" in window)) chart.classList.add("is-in");
    else {
      const io = new IntersectionObserver((entries) => {
        if (document.documentElement.classList.contains("scenes")) { io.disconnect(); return; }
        if (entries.some((e) => e.isIntersecting)) { chart.classList.add("is-in"); io.disconnect(); }
      }, { threshold: 0.35 });
      io.observe(chart);
    }
  }
})();
