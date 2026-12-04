/* Scene F: office corridor. Shot 9 (31.75-36.52 s). Frosted door, the name card, a red thread to the headline on the wall TV. */
window.SETS = window.SETS || {};
window.SETS["office-corridor"] = function () {
  const R = window.RIG, X = window.FX;
  const { el, txt, hash } = R; const { prog, key, E, cam, lerp, win } = X;
  const INK = R.INK;
  const F = {};
  const TA = CUE("alice", 33.62), TSAME = CUE("same", 34.64); // card on the name, thread on 'same'

  F.build = function (root) {
    F.g = el("g", {}, root);
    F.L0 = el("g", {}, F.g); F.L2 = el("g", {}, F.g); F.UI = el("g", {}, root);
    // walls, ceiling, floor in one-point perspective toward (960, 520)
    el("rect", { x: -900, y: -700, width: 3720, height: 2600, fill: "#2C2740" }, F.L0);
    el("path", { d: "M-400,-200 L560,250 L1360,250 L2320,-200 Z", fill: "#3C3552", stroke: INK, "stroke-width": 5 }, F.L2);
    for (let k = 0; k < 3; k++) { const y = 150 + k * 40, w = 260 - k * 70; el("ellipse", { cx: 960, cy: y, rx: w, ry: 12 - k * 3, fill: "#FFF1C4", opacity: 0.75, stroke: INK, "stroke-width": 3 }, F.L2); }
    el("path", { d: "M-400,1400 L560,860 L1360,860 L2320,1400 Z", fill: "url(#carpet)", stroke: INK, "stroke-width": 5 }, F.L2);
    el("path", { d: "M-400,-200 L560,250 L560,860 L-400,1400 Z", fill: "#4A4166", stroke: INK, "stroke-width": 5 }, F.L2);
    el("path", { d: "M2320,-200 L1360,250 L1360,860 L2320,1400 Z", fill: "#433A5E", stroke: INK, "stroke-width": 5 }, F.L2);
    el("path", { d: "M-400,1140 L560,780 L560,860 L-400,1400 Z M2320,1140 L1360,780 L1360,860 L2320,1400 Z", fill: "#3A3250", stroke: INK, "stroke-width": 4 }, F.L2);
    el("rect", { x: 560, y: 250, width: 800, height: 610, fill: "#524870", stroke: INK, "stroke-width": 5 }, F.L2);
    el("rect", { x: 560, y: 780, width: 800, height: 80, fill: "#463D62", stroke: INK, "stroke-width": 4 }, F.L2);
    // frosted door with warm light and silhouette
    const door = el("g", { stroke: INK, "stroke-linejoin": "round" }, F.L2);
    el("rect", { x: 780, y: 300, width: 360, height: 560, rx: 6, fill: "#6B4E36", "stroke-width": 7 }, door);
    el("rect", { x: 806, y: 326, width: 308, height: 420, rx: 4, fill: "#F7E6C0", "stroke-width": 5 }, door);
    F.sil = el("g", { filter: "url(#frost)" }, door);
    el("circle", { cx: 980, cy: 470, r: 46, fill: "#4A3C3A", stroke: "none" }, F.sil);
    el("path", { d: "M900,746 Q902,560 980,548 Q1058,560 1060,746 Z", fill: "#4A3C3A", stroke: "none" }, F.sil);
    el("path", { d: "M940,440 Q980,400 1020,440 L1030,520 L930,520 Z", fill: "#3A2E2C", stroke: "none" }, F.sil);
    el("rect", { x: 806, y: 326, width: 308, height: 420, rx: 4, fill: "rgba(255,255,255,0.28)", stroke: "none" }, door);
    for (let k = 0; k < 6; k++) el("path", { d: `M${830 + k * 46},340 L${806 + k * 46},740`, stroke: "rgba(255,255,255,0.25)", "stroke-width": 6 }, door);
    el("circle", { cx: 1110, cy: 600, r: 10, fill: "#E2B65A", "stroke-width": 3 }, door);
    el("path", { d: "M780,860 L1140,860 L1260,960 L660,960 Z", fill: "url(#doorLight)", stroke: "none", opacity: 0.6 }, F.L2);
    // nameplate
    const np = el("g", { stroke: INK }, F.L2);
    el("rect", { x: 1170, y: 470, width: 160, height: 64, rx: 6, fill: "#E2B65A", "stroke-width": 4 }, np);
    txt(np, 1250, 500, "A. HUANG", 22, { f: "Oswald, sans-serif", w: 700, fill: "#4A3A12" }); txt(np, 1250, 524, "EXECUTIVE", 16, { f: "Oswald, sans-serif", w: 600, fill: "#4A3A12", ls: 2 });
    // plant + bench + art
    R.tree(F.L2, 640, 860, 0.62, "#3E7A55");
    el("path", { d: "M600,860 L680,860 L672,800 L608,800 Z", fill: "#8A5A3A", stroke: INK, "stroke-width": 4 }, F.L2);
    el("rect", { x: 1180, y: 290, width: 150, height: 120, rx: 4, fill: "#E9C46A", stroke: INK, "stroke-width": 5 }, F.L2);
    el("path", { d: "M1196,390 L1240,330 L1270,370 L1290,345 L1316,390 Z", fill: "#D2453B", stroke: INK, "stroke-width": 3 }, F.L2);
    // wall TV on the left wall with the headline
    const tv = el("g", { stroke: INK, "stroke-linejoin": "round" }, F.L2); F.tv = tv;
    el("path", { d: "M60,250 L470,330 L470,600 L60,640 Z", fill: "#14172A", "stroke-width": 7 }, tv);
    el("path", { d: "M80,276 L450,348 L450,586 L80,618 Z", fill: "#1E2440", "stroke-width": 3 }, tv);
    F.tvScreen = el("g", { transform: "matrix(1,0.19,0,1,0,0)" }, tv);
    el("rect", { x: 100, y: 330, width: 330, height: 50, fill: "#E0413A", "stroke-width": 3 }, F.tvScreen);
    txt(F.tvScreen, 265, 365, "BREAKING", 30, { fill: "#fff", f: "Oswald, sans-serif", w: 700, ls: 3 });
    el("rect", { x: 100, y: 384, width: 330, height: 100, fill: "#FFFDF6", "stroke-width": 3 }, F.tvScreen);
    txt(F.tvScreen, 265, 420, "NVIDIA CEO RESIGNS", 28, { f: "Oswald, sans-serif", w: 700 });
    txt(F.tvScreen, 265, 456, "AMID AFFAIR REPORTS", 28, { f: "Oswald, sans-serif", w: 700 });
    F.tvGlow = el("path", { d: "M80,276 L450,348 L450,586 L80,618 Z", fill: "#FFFFFF", opacity: 0, stroke: "none" }, tv);
    // name card (world, hung on the right)
    F.card = el("g", { stroke: INK, "stroke-linejoin": "round", opacity: 0 }, F.L2);
    el("rect", { x: -300, y: -150, width: 600, height: 300, rx: 22, fill: "#FFFDF6", "stroke-width": 7 }, F.card);
    el("rect", { x: -270, y: -120, width: 170, height: 240, rx: 14, fill: "#D9D2C6", "stroke-width": 4 }, F.card);
    el("circle", { cx: -185, cy: -30, r: 46, fill: "#5A5560", stroke: "none" }, F.card);
    el("path", { d: "M-262,120 Q-255,30 -185,26 Q-115,30 -108,120 Z", fill: "#5A5560", stroke: "none" }, F.card);
    txt(F.card, -185, -6, "?", 56, { fill: "#D9D2C6" });
    txt(F.card, -70, -50, "Alice Huang", 58, { a: "start", w: 800 });
    txt(F.card, -70, 8, "Megaspeed executive", 34, { a: "start", w: 700, fill: "#2E8B57" });
    txt(F.card, -70, 58, "no relation to Jensen", 30, { a: "start", w: 600, fill: "#6B655B" });
    F.thread = el("path", { d: "M450,470 C700,640 1100,760 1360,672", fill: "none", stroke: "#E0413A", "stroke-width": 7, "stroke-linecap": "round", "stroke-dasharray": 1100, "stroke-dashoffset": 1100 }, F.L2);
    F.pin1 = el("circle", { cx: 450, cy: 470, r: 14, fill: "#E0413A", stroke: INK, "stroke-width": 4, opacity: 0 }, F.L2);
    F.pin2 = el("circle", { cx: 1360, cy: 672, r: 14, fill: "#E0413A", stroke: INK, "stroke-width": 4, opacity: 0 }, F.L2);
    F.note = el("g", { opacity: 0 }, F.L2);
    txt(F.note, 880, 640, "same name in the news", 44, { f: "Caveat, cursive", w: 700, fill: "#FFD04D" });
  };

  F.render = function (t, vis) {
    if (!vis) return;
    const c = { cx: key(t, [[31.75, 960], [TA - 0.2, 990, E.io], [36.52, 900, E.io]]), cy: key(t, [[31.75, 560], [TA - 0.2, 540, E.io], [36.52, 520]]), z: key(t, [[31.75, 1.25], [TA - 0.2, 1.08, E.out3], [36.52, 1.0, E.io]]) };
    cam(F.L0, c, 0.5); cam(F.L2, c, 1);
    F.sil.setAttribute("transform", `translate(${(Math.sin(t * 0.9) * 8).toFixed(1)},0)`);
    const cq = prog(t, TA - 0.25, TA + 0.25, E.back);
    F.card.setAttribute("opacity", prog(t, TA - 0.25, TA - 0.12).toFixed(3));
    F.card.setAttribute("transform", `translate(${lerp(1900, 1480, cq).toFixed(1)},${702}) rotate(${lerp(8, -3, cq).toFixed(2)}) scale(0.82)`);
    const th = prog(t, TSAME - 0.05, TSAME + 0.6, E.io);
    F.thread.setAttribute("stroke-dashoffset", (1100 * (1 - th)).toFixed(1));
    F.pin1.setAttribute("opacity", prog(t, TSAME - 0.05, TSAME + 0.02).toFixed(3)); F.pin2.setAttribute("opacity", prog(t, TSAME + 0.55, TSAME + 0.62).toFixed(3));
    F.tvGlow.setAttribute("opacity", (win(t, TSAME - 0.1, TSAME + 0.5, 0.05, 0.4) * 0.35).toFixed(3));
    const nq = prog(t, TSAME + 0.6, TSAME + 0.9, E.out3); F.note.setAttribute("opacity", nq.toFixed(3)); F.note.setAttribute("transform", `translate(0,${((1 - nq) * 10).toFixed(1)}) rotate(-4,880,640)`);
  };
  return F;
};
