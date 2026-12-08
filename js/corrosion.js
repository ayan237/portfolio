/**
 * Corrosion: a steel plate inspected as an 8 × 8 grid of 64 cells. Corrosion
 * blooms under the pointer and fades with distance; a cell counts as affected
 * once its blister passes 30% of full height, and the share of affected
 * cells is read out with its CorrosionSense tier (low ≤5%, moderate ≤20%,
 * high ≤50%, critical >50%). At rest the plate carries two old patches.
 * The slider is the bloom's radius, in cells.
 */
{
const {
  Cam, clamp, facing, fit, prism, proj, rings, unproj, spring, stepS,
  flatDot, mk, place, pointer, put, register, disposer, solid,
} = HL;

const N = 8, CELL = 15, FOOT = 12, HMAX = 46, EXT = N * CELL, PB = 6, CUT = HMAX * 0.3;

const falloff = (u) =>
  u <= 0 ? 1 : u <= 0.7 ? 1 - (u / 0.7) * 0.45 : u <= 1 ? 0.55 - ((u - 0.7) / 0.3) * 0.43 : 0.12;

const tier = (p) => (p <= 5 ? "low" : p <= 20 ? "moderate" : p <= 50 ? "high" : "critical");

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.72);
  fit(C, [[-7, -7, -PB], [EXT + 7, EXT + 7, -PB], [EXT + 7, -7, -PB], [-7, EXT + 7, -PB], [0, 0, HMAX * 0.7]], 200, 170);
  const P = proj(C), front = facing(C);
  let R = value * CELL, over = null;

  const g = mk("g", {}, svg), cells = [];
  const [pr, pi] = rings(-7, -7, EXT + 7, EXT + 7, 8, 2.2);
  put(solid(g), prism(P, front, pr, pi, -PB, 0));
  for (let s = 0; s <= 2 * (N - 1); s++) for (let i = 0; i < N; i++) {
    const j = s - i;
    if (j < 0 || j >= N) continue;
    const u = i / (N - 1), v = j / (N - 1);
    // two old patches: a broad one by the far-left edge, a small pit near the right
    const h0 = 2 + 20 * Math.exp(-((u - 0.2) ** 2 + (v - 0.7) ** 2) / 0.05) + 11 * Math.exp(-((u - 0.78) ** 2 + (v - 0.3) ** 2) / 0.02);
    const x0 = i * CELL + (CELL - FOOT) / 2, y0 = j * CELL + (CELL - FOOT) / 2;
    const [ring, inner] = rings(x0, y0, x0 + FOOT, y0 + FOOT, 2.8, 1);
    cells.push({ i, j, h0, ring, inner, sp: spring(h0, { eps: 0.04 }), el: solid(g), drawn: NaN });
  }

  // the probe: three dots in a row riding the lid of the cell under the pointer
  const mark = mk("g", {}, g), md = [];
  for (let k = 0; k < 3; k++) md.push(flatDot(mark, C, 0.7, k === 1 ? "dot" : "dot m"));
  const peak = cells.reduce((a, b) => (b.h0 > a.h0 ? b : a));
  const byCell = new Map();
  cells.forEach((c) => byCell.set(c.i + "," + c.j, c));
  let mc = null, want = peak;

  function drawMark() {
    if (want !== mc) { mc = want; mc.el.g.after(mark); }
    const cx = (mc.i + 0.5) * CELL, cy = (mc.j + 0.5) * CELL, h = Math.max(0.6, mc.sp.x);
    md.forEach((el, k) => place(el, P(cx + (k - 1) * 3, cy - (k - 1) * 3, h)));
  }
  function drawCell(c) {
    const h = Math.max(0.6, c.sp.x);
    if (h === c.drawn) return;
    c.drawn = h;
    put(c.el, prism(P, front, c.ring, c.inner, 0, h));
    c.el.sil.classList.toggle("hi", h > CUT);
  }

  function report() {
    const n = cells.filter((c) => c.sp.t > CUT).length;
    const pct = Math.round((n / cells.length) * 100);
    read.textContent = over ? `${pct}% ${tier(pct)}` : "rest";
  }

  const B = register(stage, (dt) => {
    let m = false;
    for (const c of cells) { if (stepS(c.sp, dt)) m = true; drawCell(c); }
    drawMark();
    return m;
  });
  bag.add(B.unregister);

  function retarget() {
    for (const c of cells) {
      if (!over) { c.sp.t = c.h0; continue; }
      const dx = (c.i + 0.5) * CELL - over[0], dy = (c.j + 0.5) * CELL - over[1];
      c.sp.t = Math.max(c.h0 * 0.5, HMAX * falloff(Math.hypot(dx, dy) / R));
    }
    if (over) {
      const i = clamp(Math.floor(over[0] / CELL), 0, N - 1), j = clamp(Math.floor(over[1] / CELL), 0, N - 1);
      want = byCell.get(i + "," + j);
    } else want = peak;
    report();
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => { over = unproj(C, p[0], p[1], 0); retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());
  report();

  return {
    set: (v) => { R = v * CELL; if (over) retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "corrosion",
  means: "Corrosion blooms on a steel plate under the pointer; the read-out gives the affected area and its severity tier.",
  rules: [1, 3, 4, 5],
  range: [1.2, 2.6, 5],
  tour: [[150, 200], [250, 150], [200, 120], null],
  mount,
});
}
