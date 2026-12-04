/* Scene E: Singapore at dusk. Shot 8 (27.16-31.75 s). A truck unloads, chips march into the Megaspeed tower; zoom into a lit window. */
window.SETS = window.SETS || {};
window.SETS["dusk-skyline"] = function () {
  const R = window.RIG, X = window.FX;
  const { el, txt, hash } = R; const { prog, key, E, cam, lerp, win, sprg } = X;
  const INK = R.INK;
  const EE = {};
  const TB = CUE("billions", 30.26), WIN = [1458, 362]; // counter pops on 'billions'

  EE.build = function (root) {
    EE.g = el("g", {}, root);
    EE.L0 = el("g", {}, EE.g); EE.L1 = el("g", {}, EE.g); EE.L2 = el("g", {}, EE.g); EE.UI = el("g", {}, root);
    el("rect", { x: -900, y: -700, width: 3720, height: 2400, fill: "url(#duskSky)" }, EE.L0);
    el("circle", { cx: 640, cy: 600, r: 260, fill: "url(#warmGlow)" }, EE.L0);
    el("circle", { cx: 640, cy: 600, r: 92, fill: "#FFC27A", stroke: INK, "stroke-width": 5 }, EE.L0);
    for (const [x, y, s] of [[200, 160, 1.1], [1100, 110, 0.9], [1700, 230, 1]]) el("path", { d: `M${x - 120 * s},${y} Q${x - 60 * s},${y - 40 * s} ${x},${y - 20 * s} Q${x + 70 * s},${y - 50 * s} ${x + 130 * s},${y} Z`, fill: "#F7A88A", stroke: INK, "stroke-width": 4, opacity: 0.85 }, EE.L0);
    // far skyline
    let x = -600, i = 0;
    while (x < 2500) { const w = 70 + hash(i + 11) * 120, h = 160 + hash(i + 17) * 300; el("rect", { x, y: 720 - h, width: w, height: h + 10, fill: "#6A4A7E", stroke: "#4E3762", "stroke-width": 3 }, EE.L1); x += w + 14; i++; }
    // mid skyline with windows
    const towers = [[-200, 150, 380], [-10, 120, 300], [130, 170, 460], [330, 130, 340], [490, 190, 520], [720, 140, 400], [880, 120, 300], [1020, 160, 440], [1640, 150, 380], [1810, 170, 470], [2000, 140, 320]];
    EE.lit = [];
    towers.forEach(([tx, w, h], k) => { el("rect", { x: tx, y: 730 - h, width: w, height: h, fill: "#463A6E", stroke: INK, "stroke-width": 5 }, EE.L2);
      el("rect", { x: tx + w - 26, y: 730 - h, width: 26, height: h, fill: "#3A2F5C" }, EE.L2);
      for (let r = 0; r < h / 46 - 1; r++) for (let q = 0; q < w / 34 - 1; q++) { const on = hash(k * 40 + r * 9 + q) > 0.55; const wdw = el("rect", { x: tx + 12 + q * 34, y: 730 - h + 18 + r * 46, width: 18, height: 24, rx: 2, fill: on ? "#FFD98A" : "#5A4D86" }, EE.L2); if (on) EE.lit.push(wdw); } });
    // quay + water
    el("rect", { x: -900, y: 730, width: 3720, height: 60, fill: "#8C7FA6", stroke: INK, "stroke-width": 5 }, EE.L2);
    el("rect", { x: -900, y: 788, width: 3720, height: 900, fill: "url(#water)", stroke: INK, "stroke-width": 5 }, EE.L2);
    EE.refl = el("g", { opacity: 0.35 }, EE.L2);
    towers.forEach(([tx, w, h]) => el("rect", { x: tx, y: 792, width: w, height: h * 0.55, fill: "#3A2F5C" }, EE.refl));
    el("rect", { x: 1260, y: 792, width: 330, height: 360, fill: "#2E4F78" }, EE.refl);
    el("ellipse", { cx: 640, cy: 830, rx: 160, ry: 14, fill: "#FFC27A", opacity: 0.9 }, EE.refl);
    EE.shimmer = [];
    for (let k = 0; k < 26; k++) EE.shimmer.push(el("rect", { x: -300 + hash(k) * 2500, y: 810 + hash(k + 5) * 260, width: 60 + hash(k + 9) * 120, height: 5, rx: 3, fill: "#FFE3C0", opacity: 0.45 }, EE.L2));
    // Megaspeed tower
    const T = el("g", { stroke: INK, "stroke-linejoin": "round" }, EE.L2);
    el("path", { d: "M1260,730 L1260,170 L1420,110 L1590,170 L1590,730 Z", fill: "#5D8DB8", "stroke-width": 7 }, T);
    el("path", { d: "M1520,150 L1590,170 L1590,730 L1520,730 Z", fill: "#4A77A2", stroke: "none" }, T);
    for (let r = 0; r < 9; r++) for (let q = 0; q < 4; q++) { const wx = 1282 + q * 74, wy = 240 + r * 52; el("rect", { x: wx, y: wy, width: 56, height: 36, rx: 3, fill: (r === 2 && q === 2) ? "#FFE3A6" : (hash(r * 4 + q + 1) > 0.5 ? "#FFD98A" : "#9CC3DA"), "stroke-width": 3 }, T); }
    el("rect", { x: 1290, y: 176, width: 270, height: 50, rx: 8, fill: "#1A1D2C", "stroke-width": 4 }, T);
    txt(T, 1425, 212, "MEGASPEED", 34, { fill: "#fff", f: "Oswald, sans-serif", w: 700, ls: 4 });
    el("rect", { x: 1380, y: 640, width: 90, height: 90, fill: "#2B3150", "stroke-width": 5 }, T);
    el("rect", { x: 1360, y: 626, width: 130, height: 16, fill: "#1A1D2C", "stroke-width": 4 }, T);
    EE.winGlow = el("rect", { x: WIN[0] - 28, y: WIN[1] - 18, width: 56, height: 36, fill: "#FFE3A6", stroke: "none", opacity: 0 }, EE.L2);
    // truck
    EE.truck = el("g", { stroke: INK, "stroke-linejoin": "round" }, EE.L2);
    el("rect", { x: -300, y: -150, width: 300, height: 150, rx: 8, fill: "#F4EFE6", "stroke-width": 6 }, EE.truck);
    el("rect", { x: -280, y: -110, width: 120, height: 58, rx: 6, fill: "#2E8B57", "stroke-width": 4 }, EE.truck);
    for (let k = 0; k < 3; k++) el("rect", { x: -268 + k * 34, y: -100, width: 24, height: 38, rx: 3, fill: "#F2B632", "stroke-width": 3 }, EE.truck);
    txt(EE.truck, -90, -60, "CARGO", 34, { f: "Oswald, sans-serif", w: 700, fill: "#6B655B" });
    el("path", { d: "M0,-110 L70,-110 L104,-60 L104,0 L0,0 Z", fill: "#E0413A", "stroke-width": 6 }, EE.truck);
    el("path", { d: "M12,-98 L62,-98 L88,-62 L12,-62 Z", fill: "#BFE0EE", "stroke-width": 4 }, EE.truck);
    EE.wheels = [-220, -70, 60].map((wx) => { const w = el("g", { transform: `translate(${wx},0)` }, EE.truck); el("circle", { cx: 0, cy: 0, r: 28, fill: "#24232A", "stroke-width": 5 }, w); el("path", { d: "M-12,0 L12,0 M0,-12 L0,12", stroke: "#9A9AA4", "stroke-width": 4 }, w); return w; });
    EE.door = el("rect", { x: -300, y: -150, width: 18, height: 150, fill: "#D9D4C8", stroke: INK, "stroke-width": 4 }, EE.truck);
    EE.chars = el("g", { filter: "url(#boil)" }, EE.L2);
    EE.chips = []; for (let k = 0; k < 7; k++) EE.chips.push(R.makeChip(EE.chars));
    // UI: place tag + counter
    EE.place = el("g", { opacity: 0 }, EE.UI);
    el("rect", { x: 80, y: 70, width: 360, height: 84, rx: 14, fill: "#FFFDF6", stroke: INK, "stroke-width": 6 }, EE.place);
    R.sgFlag(EE.place, 104, 88, 70); txt(EE.place, 300, 128, "SINGAPORE", 40, { f: "Oswald, sans-serif", w: 700, ls: 3 });
    EE.cnt = el("g", { opacity: 0 }, EE.UI);
    el("rect", { x: 80, y: 184, width: 520, height: 250, rx: 22, fill: "#FFFDF6", stroke: INK, "stroke-width": 6 }, EE.cnt);
    txt(EE.cnt, 340, 244, "MEGASPEED · REPORTED PURCHASES", 26, { w: 800, fill: "#6B655B", ls: 1 });
    EE.cntV = txt(EE.cnt, 340, 342, "$0B", 92, { f: "Oswald, sans-serif", w: 700, fill: "#2E8B57" });
    txt(EE.cnt, 340, 400, "estimates range by outlet", 28, { w: 600, fill: "#6B655B" });
  };

  EE.render = function (t, vis) {
    if (!vis) return;
    const c = { cx: key(t, [[27.16, 900], [31.2, 1180, E.io], [31.75, WIN[0], E.in3]]), cy: key(t, [[27.16, 520], [31.2, 470, E.io], [31.75, WIN[1], E.in3]]), z: key(t, [[27.16, 1.02], [31.2, 1.14, E.io], [31.75, 7.0, E.in3]]) };
    c.sx = t < 27.36 ? lerp(800, 0, prog(t, 27.16, 27.36, E.out3)) : 0;
    cam(EE.L0, c, 0.15); cam(EE.L1, c, 0.4); cam(EE.L2, c, 1);
    EE.shimmer.forEach((s, k) => { s.setAttribute("transform", `translate(${(Math.sin(t * 1.3 + k) * 26).toFixed(1)},0)`); s.setAttribute("opacity", (0.25 + 0.25 * Math.sin(t * 2.4 + k * 1.7)).toFixed(2)); });
    EE.lit.forEach((w, k) => { if (k % 9 === 0) w.setAttribute("opacity", (0.7 + 0.3 * Math.sin(t * 3 + k)).toFixed(2)); });
    // truck drives in and stops
    const dq = prog(t, 27.2, 28.35, E.out3);
    const tx = lerp(-200, 1240, dq), stop = t > 28.35 ? (1 - sprg(t, 28.35, 0.5, 0.4, 16)) : 0;
    EE.truck.setAttribute("transform", `translate(${tx.toFixed(1)},${(730 + 28).toFixed(1)}) rotate(${(stop * -1.5).toFixed(2)},0,0)`);
    EE.wheels.forEach((w, k) => w.setAttribute("transform", `translate(${[-220, -70, 60][k]},0) rotate(${(dq * 1440).toFixed(0)})`));
    EE.door.setAttribute("transform", `rotate(${(-110 * prog(t, 28.45, 28.8, E.back)).toFixed(1)},-300,-75)`);
    // chips march from the truck's back door into the tower door
    EE.chips.forEach((C, k) => { const st = 28.7 + k * 0.38, q = prog(t, st, st + 1.5);
      const sx = tx - 300, ex = 1425; const xx = lerp(sx, ex, q);
      const hopIn = t > st && t < st + 0.25 ? Math.sin(Math.PI * prog(t, st, st + 0.25)) * 40 : 0;
      R.poseChip(C, { x: xx, y: 730 - 102 * 0.26 + 6, sc: 0.26, walk: q > 0 && q < 1, a: q > 0 && q < 0.995 ? 1 : 0, hop: hopIn, lookX: 1, smile: 0.6, seed: k * 0.9 }, t); });
    // tags
    const pq = prog(t, 27.45, 27.8, E.back); EE.place.setAttribute("opacity", Math.min(prog(t, 27.45, 27.55), 1 - prog(t, 31.3, 31.5)).toFixed(3)); EE.place.setAttribute("transform", `translate(260,112) scale(${pq.toFixed(3)}) translate(-260,-112)`);
    const cq = prog(t, TB - 0.2, TB + 0.15, E.back); EE.cnt.setAttribute("opacity", Math.min(prog(t, TB - 0.2, TB - 0.08), 1 - prog(t, 31.3, 31.5)).toFixed(3)); EE.cnt.setAttribute("transform", `translate(340,309) scale(${cq.toFixed(3)}) translate(-340,-309)`);
    const v = prog(t, TB, TB + 0.9, E.out3);
    EE.cntV.textContent = v < 1 ? "$" + (2 * v).toFixed(1) + "B…" : "$2B–$7.5B";
    EE.winGlow.setAttribute("opacity", prog(t, 31.2, 31.5).toFixed(3));
  };
  return EE;
};
