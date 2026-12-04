/* Scene C: keynote stage. Shots 5-6 (15.72-21.8 s). Gauge 95% -> 0%, then revenue keeps climbing; zoom through the chart's peak. */
window.SETS = window.SETS || {};
window.SETS["keynote-stage"] = function () {
  const R = window.RIG, X = window.FX;
  const { el, txt, hash } = R; const { prog, key, E, cam, lerp, clamp, win, shake } = X;
  const INK = R.INK;
  const C = {};
  const T95 = CUE("ninetyfive", 18.75), TZ = CUE("zero", 19.39), SWAP = CUE("climbing", 20.9) - 1.08; // gauge drops on 'zero', screen swaps as the next line starts
  const GX = 1230, GY = 560, GR = 270;
  // revenue line points in screen space (illustrative shape, no figures)
  const LINE = [[880, 590], [960, 575], [1040, 560], [1110, 548], [1180, 520], [1250, 500], [1320, 455], [1390, 420], [1460, 360], [1530, 300], [1600, 236], [1650, 196]];
  C.peak = LINE[LINE.length - 1];

  C.build = function (root) {
    C.g = el("g", {}, root);
    C.L0 = el("g", {}, C.g); C.L2 = el("g", {}, C.g); C.L3 = el("g", {}, C.g);
    el("rect", { x: -900, y: -700, width: 3720, height: 2400, fill: "url(#stageGlow)" }, C.L0);
    // back wall panels
    for (let i = 0; i < 16; i++) el("rect", { x: -320 + i * 170, y: 60, width: 150, height: 700, rx: 6, fill: i % 2 ? "#171A2C" : "#1B1F34", stroke: "#0E1020", "stroke-width": 4 }, C.L0);
    // truss + lights
    el("rect", { x: -200, y: 40, width: 2320, height: 34, fill: "#2A2D40", stroke: INK, "stroke-width": 5 }, C.L2);
    for (let i = 0; i < 40; i++) el("path", { d: `M${-200 + i * 58},40 L${-171 + i * 58},74`, stroke: "#45495F", "stroke-width": 4 }, C.L2);
    C.cones = [[260, 520], [560, 520], [1700, 1200]].map(([x, tx], i) => { const g = el("g", {}, C.L2);
      el("path", { d: `M${x - 18},88 L${x + 18},88 L${tx + 170},880 L${tx - 170},880 Z`, fill: "url(#spotCone)" }, g);
      el("rect", { x: x - 26, y: 66, width: 52, height: 36, rx: 6, fill: "#3A3D52", stroke: INK, "stroke-width": 4 }, g); return g; });
    // LED screen
    const scr = el("g", {}, C.L2);
    el("rect", { x: 760, y: 110, width: 940, height: 560, rx: 14, fill: "#0D1020", stroke: INK, "stroke-width": 8 }, scr);
    el("rect", { x: 776, y: 126, width: 908, height: 528, rx: 8, fill: "#131733" }, scr);
    C.scrGlow = el("rect", { x: 700, y: 60, width: 1060, height: 660, rx: 40, fill: "url(#greenGlow)", opacity: 0.25 }, C.L0);
    // gauge mode
    C.gauge = el("g", {}, scr);
    txt(C.gauge, GX, 190, "CHINA AI-CHIP MARKET SHARE", 40, { fill: "#F4EFE6", f: "Oswald, sans-serif", w: 600, ls: 3 });
    el("path", { d: `M${GX - GR},${GY} A${GR},${GR} 0 0 1 ${GX + GR},${GY}`, fill: "none", stroke: "#2A2F52", "stroke-width": 56 }, C.gauge);
    C.garc = el("path", { d: "", fill: "none", stroke: "#76B900", "stroke-width": 56 }, C.gauge);
    for (let i = 0; i <= 10; i++) { const a = Math.PI + (i * Math.PI) / 10; el("path", { d: `M${(GX + (GR - 48) * Math.cos(a)).toFixed(1)},${(GY + (GR - 48) * Math.sin(a)).toFixed(1)} L${(GX + (GR - 34) * Math.cos(a)).toFixed(1)},${(GY + (GR - 34) * Math.sin(a)).toFixed(1)}`, stroke: "#8C93B8", "stroke-width": i % 5 ? 3 : 6 }, C.gauge); }
    txt(C.gauge, GX - GR, GY + 54, "0%", 30, { fill: "#8C93B8", f: "Oswald, sans-serif", w: 600 }); txt(C.gauge, GX + GR, GY + 54, "100%", 30, { fill: "#8C93B8", f: "Oswald, sans-serif", w: 600 });
    C.gnum = txt(C.gauge, GX, GY - 70, "0%", 120, { fill: "#76B900", f: "Oswald, sans-serif", w: 700 });
    C.needle = el("g", {}, C.gauge);
    el("path", { d: `M0,-12 L${GR - 40},0 L0,12 Z`, fill: "#F4EFE6", stroke: INK, "stroke-width": 4 }, C.needle);
    el("circle", { cx: GX, cy: GY, r: 26, fill: "#E0413A", stroke: INK, "stroke-width": 5 }, C.gauge);
    txt(C.gauge, GX, 638, "his own words, Oct 2025", 26, { fill: "#8C93B8", w: 600 });
    // chart mode
    C.chart = el("g", { opacity: 0 }, scr);
    txt(C.chart, GX, 190, "NVIDIA REVENUE", 40, { fill: "#F4EFE6", f: "Oswald, sans-serif", w: 600, ls: 3 });
    el("path", { d: "M860,230 L860,610 L1660,610", fill: "none", stroke: "#4A5078", "stroke-width": 5 }, C.chart);
    for (let k = 1; k < 5; k++) el("path", { d: `M860,${610 - k * 80} L1660,${610 - k * 80}`, stroke: "#22284A", "stroke-width": 3 }, C.chart);
    txt(C.chart, 1640, 640, "illustrative shape · direction only", 22, { fill: "#8C93B8", w: 600, a: "end" });
    C.lineGlow = el("path", { d: "", fill: "none", stroke: "#9BE04A", "stroke-width": 22, opacity: 0.25, "stroke-linecap": "round", "stroke-linejoin": "round" }, C.chart);
    C.line = el("path", { d: "", fill: "none", stroke: "#76B900", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }, C.chart);
    C.dot = el("circle", { cx: 0, cy: 0, r: 14, fill: "#151A2E", stroke: "#9BE04A", "stroke-width": 7 }, C.chart);
    el("rect", { x: 776, y: 126, width: 908, height: 528, rx: 8, fill: "url(#screenGlass)" }, scr);
    // stage floor
    el("rect", { x: -900, y: 780, width: 3720, height: 900, fill: "#14172A" }, C.L2);
    el("path", { d: "M-900,780 L2820,780", stroke: "#3A3F60", "stroke-width": 6 }, C.L2);
    el("rect", { x: 760, y: 800, width: 940, height: 90, fill: "#76B900", opacity: 0.06 }, C.L2);
    C.pool = el("ellipse", { cx: 520, cy: 878, rx: 230, ry: 34, fill: "#FFF1C4", opacity: 0.32 }, C.L2);
    C.chars = el("g", { filter: "url(#boil)" }, C.L2);
    C.J = R.makeJensen(C.chars);
    // audience (foreground)
    for (let i = 0; i < 15; i++) { const x = -60 + i * 150 + (hash(i) - 0.5) * 50, y = 1060 + hash(i + 3) * 40, s = 0.9 + hash(i + 8) * 0.35;
      el("path", { d: `M${x - 90 * s},${y + 160} Q${x - 86 * s},${y - 20 * s} ${x},${y - 30 * s} Q${x + 86 * s},${y - 20 * s} ${x + 90 * s},${y + 160} Z`, fill: "#0A0B14", stroke: "#05060C", "stroke-width": 4 }, C.L3);
      el("circle", { cx: x, cy: y - 80 * s, r: 52 * s, fill: "#0C0D18", stroke: "#05060C", "stroke-width": 4 }, C.L3); }
    C.phones = [[300, 960], [980, 975], [1500, 950]].map(([x, y]) => { const g = el("g", {}, C.L3); el("rect", { x: x - 22, y: y - 40, width: 44, height: 74, rx: 8, fill: "#1E2030", stroke: "#05060C", "stroke-width": 4 }, g);
      el("rect", { x: x - 16, y: y - 33, width: 32, height: 58, rx: 4, fill: "#BFE3FF" }, g); el("circle", { cx: x, cy: y, r: 90, fill: "url(#flashGlow)", opacity: 0.25 }, g); return g; });
    C.zoomDot = el("circle", { cx: C.peak[0], cy: C.peak[1], r: 0, fill: "#151A2E" }, C.L2);
  };

  function linePath(q) {
    const n = LINE.length - 1, f = q * n, k = Math.floor(f), r = f - k;
    let d = `M${LINE[0][0]},${LINE[0][1]}`;
    for (let i = 1; i <= Math.min(k, n); i++) d += ` L${LINE[i][0]},${LINE[i][1]}`;
    let end = LINE[Math.min(k, n)];
    if (k < n) { end = [lerp(LINE[k][0], LINE[k + 1][0], r), lerp(LINE[k][1], LINE[k + 1][1], r)]; d += ` L${end[0].toFixed(1)},${end[1].toFixed(1)}`; }
    return { d, end };
  }

  C.render = function (t, vis) {
    if (!vis) return;
    const c = { cx: key(t, [[15.72, 960], [19.6, 930, E.lin], [20.5, 940], [21.38, 1340, E.io], [21.8, C.peak[0], E.in3]]),
      cy: key(t, [[15.72, 560], [19.6, 560, E.lin], [20.5, 560], [21.38, 400, E.io], [21.8, C.peak[1], E.in3]]),
      z: key(t, [[15.72, 1.12], [16.2, 1.0, E.out3], [19.6, 1.06, E.lin], [20.5, 1.06], [21.38, 1.75, E.io], [21.8, 7.5, E.in3]]) };
    c.sx = shake(t, 15.72, 0.3, 6, 50);
    cam(C.L0, c, 0.6); cam(C.L2, c, 1); cam(C.L3, c, 1.3);
    const lightsOn = prog(t, 15.72, 15.8);
    C.cones.forEach((g, i) => g.setAttribute("opacity", (lightsOn * (0.85 + 0.15 * Math.sin(t * 3 + i))).toFixed(3)));
    // gauge value
    const v = t < T95 + 0.25 ? 0.95 * prog(t, 16.15, 17.25, E.io) : 0.95 * (1 - prog(t, TZ - 0.4, TZ + 0.02, E.in3));
    const a2 = Math.PI * (1 + v);
    C.garc.setAttribute("d", v > 0.003 ? `M${GX - GR},${GY} A${GR},${GR} 0 0 1 ${(GX + GR * Math.cos(a2)).toFixed(1)},${(GY + GR * Math.sin(a2)).toFixed(1)}` : "");
    C.garc.setAttribute("stroke", v > 0.4 ? "#76B900" : "#E0413A");
    const wob = t > TZ && t < TZ + 0.5 ? Math.sin((t - TZ) * 45) * 5 * (1 - (t - TZ) / 0.5) : 0;
    C.needle.setAttribute("transform", `translate(${GX},${GY}) rotate(${(180 + 180 * v + wob).toFixed(1)})`);
    C.gnum.textContent = Math.round(v * 100) + "%"; C.gnum.setAttribute("fill", v > 0.4 ? "#76B900" : "#E0413A");
    // swap to chart
    const sw = prog(t, SWAP - 0.05, SWAP + 0.15);
    C.gauge.setAttribute("opacity", (1 - prog(t, SWAP - 0.1, SWAP + 0.05)).toFixed(3));
    C.chart.setAttribute("opacity", sw.toFixed(3));
    C.scrGlow.setAttribute("opacity", (0.2 + 0.25 * (t < SWAP ? v : 1)).toFixed(3));
    const lq = prog(t, 19.95, 21.2, E.io);
    const lp = linePath(lq); C.line.setAttribute("d", lp.d); C.lineGlow.setAttribute("d", lp.d);
    C.dot.setAttribute("cx", lp.end[0].toFixed(1)); C.dot.setAttribute("cy", lp.end[1].toFixed(1)); C.dot.setAttribute("r", (14 + 3 * Math.sin(t * 8)).toFixed(1));
    // zoom-through: the peak dot becomes the next scene's dark ground
    C.zoomDot.setAttribute("r", (prog(t, 21.45, 21.8, E.in3) * 170).toFixed(1));
    // Jensen acts
    const gest = prog(t, 15.95, 16.35, E.back), drop = prog(t, TZ - 0.4, TZ - 0.1, E.out3), shrug = prog(t, TZ - 0.05, TZ + 0.3, E.back), shrugOut = prog(t, SWAP - 0.2, SWAP + 0.1);
    const sly = prog(t, SWAP, SWAP + 0.35, E.out3), point2 = prog(t, 20.2, 20.55, E.back);
    let armR, armL;
    if (t < TZ - 0.4) { armR = { u: lerp(6, 72, gest), f: lerp(-4, 18, gest), h: 10 }; armL = { u: 8, f: -10 }; }
    else if (t < SWAP - 0.2) { armR = { u: lerp(72, 24, Math.max(drop, shrug)), f: lerp(18, 96, shrug), h: -20 * shrug }; armL = { u: lerp(8, 24, shrug), f: lerp(-10, 96, shrug), h: -20 * shrug }; }
    else { armR = { u: lerp(24, lerp(8, 64, point2), shrugOut), f: lerp(96, lerp(-6, 30, point2), shrugOut), h: 0 }; armL = { u: lerp(24, 6, shrugOut), f: lerp(96, -40, shrugOut), fs: 1 }; }
    R.poseJensen(C.J, { x: 520, y: 880, sc: 0.98, armR, armL,
      turn: t < 16.0 ? 0 : t < TZ - 0.4 ? 0.7 : t < SWAP ? lerp(0.7, 0, prog(t, TZ - 0.4, TZ)) : lerp(0, 0.5, point2),
      look: t < 16.0 ? [0, 0] : t < TZ - 0.4 ? [1, -0.4] : t < SWAP ? [0, 0.2] : t < 20.2 ? [-0.2, 0] : [1, -0.4],
      smile: t < TZ - 0.5 ? 0.75 : t < SWAP ? lerp(0.75, -0.8, prog(t, TZ - 0.5, TZ)) : lerp(-0.8, 0.9, sly), open: t > 16.2 && t < 17.6 ? 0.35 + 0.2 * Math.sin(t * 14) : (t > TZ - 0.2 && t < TZ + 0.5 ? 0.3 : 0),
      brow: t < TZ - 0.5 ? 0.35 : t < SWAP ? -0.9 : lerp(-0.9, 0.85, sly), squint: sly * 0.35, tilt: t > SWAP ? sly * -6 : (t > TZ ? -3 : 0), headDrop: t > TZ && t < SWAP ? 4 : 0, sweat: t > TZ && t < SWAP + 0.3 ? 0.9 : 0, seed: 1.7, squash: t > TZ - 0.05 && t < TZ + 0.3 ? Math.sin(Math.PI * prog(t, TZ - 0.05, TZ + 0.3)) * 0.8 : 0 }, t);
    C.pool.setAttribute("opacity", (0.32 * lightsOn).toFixed(3));
    C.phones.forEach((g, i) => g.setAttribute("transform", `translate(0,${(Math.sin(t * 1.6 + i * 2) * 6).toFixed(1)})`));
  };
  return C;
};
