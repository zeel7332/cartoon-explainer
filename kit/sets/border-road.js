/* Scene B: the export ban. Shot 4 (11.75-15.72 s). An official pulls a lever, the border shutter slams, the chip bonks. */
window.SETS = window.SETS || {};
window.SETS["border-road"] = function () {
  const R = window.RIG, X = window.FX;
  const { el, txt, hash } = R; const { prog, key, E, cam, lerp, shake, sprg, win } = X;
  const INK = R.INK;
  const B = {};
  const SLAM = CUE("banned", 13.48) - 0.03, HIT = SLAM + 0.06; // shutter lands on the word

  B.build = function (root) {
    B.g = el("g", {}, root);
    B.L0 = el("g", {}, B.g); B.L1 = el("g", {}, B.g); B.L2 = el("g", {}, B.g); B.UI = el("g", {}, root);
    el("rect", { x: -900, y: -700, width: 3720, height: 2400, fill: "url(#daySky)" }, B.L0);
    el("circle", { cx: 1500, cy: 200, r: 180, fill: "url(#warmGlow)" }, B.L0);
    el("circle", { cx: 1500, cy: 200, r: 62, fill: "#FFE7A0", stroke: INK, "stroke-width": 5 }, B.L0);
    B.clouds = [[200, 170, 1.2], [880, 110, 0.9], [1900, 260, 1], [-300, 300, 1.1]].map(([x, y, s]) => {
      const g = el("g", {}, B.L0); el("path", { d: `M${-110 * s},0 Q${-100 * s},${-50 * s} ${-40 * s},${-44 * s} Q${-10 * s},${-90 * s} ${50 * s},${-60 * s} Q${110 * s},${-70 * s} ${118 * s},0 Z`, fill: "#FFFDF6", stroke: INK, "stroke-width": 5 }, g); g._x = x; g._y = y; return g; });
    // far hills
    el("path", { d: "M-600,760 Q-300,560 0,680 Q300,560 640,690 Q960,580 1280,690 Q1600,560 1960,680 Q2260,580 2600,700 L2600,1400 L-600,1400 Z", fill: "#A9C99A", stroke: INK, "stroke-width": 5 }, B.L1);
    el("path", { d: "M-600,800 Q-200,700 200,770 Q620,690 1000,780 Q1400,700 1800,770 Q2200,700 2600,780 L2600,1400 L-600,1400 Z", fill: "#8FB884", stroke: INK, "stroke-width": 5 }, B.L1);
    // ground + road
    el("rect", { x: -900, y: 820, width: 3720, height: 800, fill: "#E9DDC2", stroke: INK, "stroke-width": 5 }, B.L2);
    el("rect", { x: -900, y: 868, width: 3720, height: 92, fill: "#8E8A86", stroke: INK, "stroke-width": 5 }, B.L2);
    for (let x = -880; x < 2800; x += 120) el("rect", { x, y: 910, width: 60, height: 8, rx: 4, fill: "#F4EFE6" }, B.L2);
    for (let i = 0; i < 18; i++) el("path", { d: `M${-600 + i * 190},${1010 + (i % 3) * 30} q10,-16 20,0 q10,-14 20,0`, fill: "none", stroke: "#B9A97F", "stroke-width": 4 }, B.L2);
    // USA factory
    const fac = el("g", { stroke: INK, "stroke-linejoin": "round" }, B.L2);
    el("rect", { x: 330, y: 470, width: 46, height: 160, fill: "#A55B4A", "stroke-width": 5 }, fac);
    el("rect", { x: 326, y: 460, width: 54, height: 18, fill: "#8C4A3C", "stroke-width": 5 }, fac);
    el("path", { d: "M40,870 L40,620 L150,560 L150,620 L260,560 L260,620 L370,560 L370,620 L480,560 L480,870 Z", fill: "#D7CCB8", "stroke-width": 6 }, fac);
    for (const x of [60, 170, 280, 390]) el("path", { d: `M${x + 6},612 L${x + 84},570 L${x + 84},612 Z`, fill: "#BFE0EE", "stroke-width": 4 }, fac);
    el("rect", { x: 90, y: 740, width: 110, height: 130, fill: "#8C7A62", "stroke-width": 5 }, fac);
    for (let k = 0; k < 4; k++) el("path", { d: `M90,${764 + k * 26} L200,${764 + k * 26}`, stroke: "#6E604C", "stroke-width": 3 }, fac);
    for (const x of [250, 360]) el("rect", { x, y: 680, width: 80, height: 60, rx: 4, fill: "#F7D774", "stroke-width": 4 }, fac);
    el("rect", { x: 230, y: 800, width: 200, height: 46, rx: 6, fill: "#2E8B57", "stroke-width": 4 }, fac);
    txt(fac, 330, 834, "CHIP WORKS", 26, { fill: "#fff", f: "Oswald, sans-serif", w: 700, ls: 2 });
    B.smoke = [0, 1, 2, 3].map(() => el("circle", { cx: 353, cy: 440, r: 20, fill: "#F4EFE6", stroke: INK, "stroke-width": 4 }, B.L2));
    el("path", { d: "M540,870 L540,560", stroke: INK, "stroke-width": 7 }, B.L2);
    B.usF = el("g", {}, B.L2); B.usF.setAttribute("data-base", "translate(0,0)"); R.usFlag(B.usF, 543, 562, 130);
    signPost(B.L2, 640, "USA");
    // China side
    const cn = el("g", { stroke: INK, "stroke-linejoin": "round" }, B.L2);
    for (const [x, w, h, c] of [[1560, 120, 300, "#E7B9A8"], [1690, 150, 420, "#DFA592"], [1850, 110, 260, "#E7B9A8"], [1970, 170, 380, "#D8998A"], [2150, 120, 300, "#E7B9A8"]]) {
      el("rect", { x, y: 870 - h, width: w, height: h, fill: c, "stroke-width": 5 }, cn);
      for (let r = 0; r < h / 56 - 1; r++) for (let q = 0; q < w / 44 - 1; q++) el("rect", { x: x + 16 + q * 44, y: 870 - h + 24 + r * 56, width: 22, height: 28, rx: 3, fill: hash(x + r * 9 + q) > 0.6 ? "#F7D774" : "#F6E3D8", "stroke-width": 3 }, cn);
    }
    el("path", { d: "M1530,870 L1530,560", stroke: INK, "stroke-width": 7 }, B.L2);
    B.cnF = el("g", {}, B.L2); B.cnF.setAttribute("data-base", "translate(0,0)"); R.cnFlag(B.cnF, 1533, 562, 130);
    signPost(B.L2, 1660, "CHINA");
    // fence along the border
    for (let y = 0; y < 2; y++) { el("path", { d: `M1180,${828 + y * 22} L1080,${828 + y * 22} M1460,${828 + y * 22} L1520,${828 + y * 22}`, stroke: "#6F6B68", "stroke-width": 5 }, B.L2); }
    // gate
    const gate = el("g", { stroke: INK, "stroke-linejoin": "round" }, B.L2);
    el("rect", { x: 1170, y: 470, width: 44, height: 410, fill: "#8E8A86", "stroke-width": 6 }, gate);
    el("rect", { x: 1426, y: 470, width: 44, height: 410, fill: "#8E8A86", "stroke-width": 6 }, gate);
    el("rect", { x: 1150, y: 440, width: 340, height: 50, rx: 6, fill: "#5F5B58", "stroke-width": 6 }, gate);
    for (let k = 0; k < 6; k++) el("path", { d: `M${1160 + k * 56},446 L${1190 + k * 56},484`, stroke: "#F2B632", "stroke-width": 9 }, gate);
    const cdef = el("defs", {}, B.L2); cdef.innerHTML = `<clipPath id="shutClip"><rect x="1210" y="488" width="220" height="392"/></clipPath>`;
    B.shutterC = el("g", { "clip-path": "url(#shutClip)" }, B.L2);
    B.shutter = el("g", {}, B.shutterC);
    el("rect", { x: 1214, y: 490, width: 212, height: 384, fill: "#E0413A", stroke: INK, "stroke-width": 6 }, B.shutter);
    for (let k = 1; k < 9; k++) el("path", { d: `M1214,${490 + k * 43} L1426,${490 + k * 43}`, stroke: "#B32D27", "stroke-width": 5 }, B.shutter);
    el("rect", { x: 1214, y: 852, width: 212, height: 22, fill: "#5F5B58", stroke: INK, "stroke-width": 5 }, B.shutter);
    B.stamp = el("g", { opacity: 0 }, B.L2);
    el("rect", { x: -150, y: -58, width: 300, height: 116, rx: 12, fill: "rgba(255,253,246,0.92)", stroke: "#7A1A16", "stroke-width": 8 }, B.stamp);
    txt(B.stamp, 0, 12, "BANNED", 66, { fill: "#7A1A16", f: "Oswald, sans-serif", w: 700, ls: 4 });
    txt(B.stamp, 0, 44, "TOP AI CHIPS · 2022", 20, { fill: "#7A1A16", f: "Oswald, sans-serif", w: 600, ls: 1 });
    // booth + official + lever
    B.boothG = el("g", { transform: "translate(150,118) scale(0.8)" }, B.L2);
    const booth = el("g", { stroke: INK, "stroke-linejoin": "round" }, B.boothG);
    el("path", { d: "M900,880 L900,610 L1110,610 L1110,880 Z", fill: "#F4EFE6", "stroke-width": 6 }, booth);
    el("path", { d: "M880,616 L1005,560 L1130,616 Z", fill: "#2F4C8C", "stroke-width": 6 }, booth);
    el("rect", { x: 920, y: 640, width: 170, height: 110, rx: 6, fill: "#BFE0EE", "stroke-width": 5 }, booth);
    el("rect", { x: 896, y: 748, width: 218, height: 30, fill: "#D9CFBC", "stroke-width": 5 }, booth);
    el("rect", { x: 912, y: 800, width: 186, height: 50, rx: 6, fill: "#2F4C8C", "stroke-width": 4 }, booth);
    txt(booth, 1005, 821, "US EXPORT", 20, { fill: "#fff", f: "Oswald, sans-serif", w: 700, ls: 2 }); txt(booth, 1005, 843, "CONTROL", 20, { fill: "#fff", f: "Oswald, sans-serif", w: 700, ls: 2 });
    B.boothC = el("g", { filter: "url(#boil)" }, B.boothG);
    B.chars = el("g", { filter: "url(#boil)" }, B.L2);
    B.off = R.makePerson(B.boothC, { skin: "#F1CBA4", hair: "side", hairCol: "#6B4A2F", top: "#fff", jacket: "#2B3150", tie: "#C8323A", pants: "#2B3150", glasses: true });
    el("path", { d: "M896,778 L1114,778 L1114,748 L896,748 Z", fill: "#D9CFBC", stroke: INK, "stroke-width": 5 }, B.boothC);
    B.lever = el("g", {}, B.boothC);
    el("rect", { x: -8, y: -110, width: 16, height: 110, rx: 6, fill: "#5F5B58", stroke: INK, "stroke-width": 4 }, B.lever);
    el("circle", { cx: 0, cy: -118, r: 18, fill: "#E0413A", stroke: INK, "stroke-width": 4 }, B.lever);
    el("rect", { x: 1060, y: 744, width: 40, height: 14, rx: 4, fill: "#5F5B58", stroke: INK, "stroke-width": 4 }, B.boothC);
    B.chip = R.makeChip(B.chars);
    B.stars = el("g", {}, B.chars); for (let i = 0; i < 3; i++) el("path", { d: R.star(0, 0, 18), fill: "#FFD04D", stroke: INK, "stroke-width": 3.5 }, B.stars);
    // screen-space year tag
    B.year = el("g", { opacity: 0 }, B.UI);
    el("rect", { x: 80, y: 70, width: 210, height: 92, rx: 14, fill: "#FFD04D", stroke: INK, "stroke-width": 6 }, B.year);
    txt(B.year, 185, 140, "2022", 64, { f: "Oswald, sans-serif", w: 700 });
    B.capt = el("g", { opacity: 0 }, B.UI);
    el("rect", { x: 310, y: 82, width: 470, height: 68, rx: 12, fill: "#FFFDF6", stroke: INK, "stroke-width": 5 }, B.capt);
    txt(B.capt, 545, 128, "US bans top AI chips to China", 30, { w: 700 });
  };
  function signPost(p, x, label) { const g = el("g", { stroke: INK }, p); el("path", { d: `M${x},870 L${x},760`, "stroke-width": 7 }, g);
    el("rect", { x: x - 80, y: 712, width: 160, height: 56, rx: 8, fill: "#2E8B57", "stroke-width": 5 }, g); txt(g, x, 752, label, 34, { fill: "#fff", f: "Oswald, sans-serif", w: 700, ls: 3 }); }

  B.render = function (t, vis) {
    if (!vis) return;
    const c = { cx: key(t, [[11.75, 620], [13.4, 1000, E.io], [13.75, 1060, E.out3], [15.72, 1040]]), cy: key(t, [[11.75, 640], [13.4, 650], [13.75, 640], [15.72, 630]]),
      z: key(t, [[11.75, 1.12], [13.4, 1.12], [13.6, 1.28, E.out3], [15.72, 1.22]]) };
    c.sx = shake(t, SLAM, 0.35, 16, 60) + (t < 11.95 ? lerp(700, 0, prog(t, 11.75, 11.95, E.out3)) : 0); c.sy = shake(t, SLAM, 0.35, 10, 48);
    cam(B.L0, c, 0.12); cam(B.L1, c, 0.45); cam(B.L2, c, 1);
    B.clouds.forEach((g, i) => g.setAttribute("transform", `translate(${(g._x + t * (8 + i * 3)).toFixed(1)},${g._y})`));
    B.smoke.forEach((s, i) => { const q = ((t * 0.5 + i / 4) % 1); s.setAttribute("transform", `translate(${(q * 60).toFixed(1)},${(-q * 220).toFixed(1)}) scale(${(0.6 + q * 1.4).toFixed(2)})`); s.setAttribute("opacity", (1 - q).toFixed(2)); });
    B.usF.setAttribute("transform", `skewY(${(Math.sin(t * 3) * 2.5).toFixed(2)})`); B.cnF.setAttribute("transform", `skewY(${(Math.sin(t * 3 + 1) * 2.5).toFixed(2)})`);
    // official pulls the lever
    const pull = prog(t, SLAM - 0.36, SLAM - 0.04, E.in3), wind = prog(t, SLAM - 0.63, SLAM - 0.36, E.out3);
    R.posePerson(B.off, { x: 1000, y: 900, sc: 0.84, look: [t < SLAM - 0.7 ? -0.9 : 0.9, 0.2], brow: t > SLAM - 0.7 ? -0.6 : 0.2, smile: t > SLAM - 0.7 ? -0.4 : 0.1, armF: lerp(-10, -150, wind) + 90 * pull, keepProp: 0, open: t > SLAM && t < SLAM + 0.45 ? 0.4 : 0, seed: 2.2 }, t);
    B.lever.setAttribute("transform", `translate(1080,752) rotate(${(lerp(-40, 38, pull)).toFixed(1)})`);
    // shutter slams
    const sl = prog(t, SLAM - 0.2, SLAM, E.in3), bounce = t > SLAM ? Math.sin(Math.PI * prog(t, SLAM, SLAM + 0.18)) * 18 : 0;
    B.shutter.setAttribute("transform", `translate(0,${(-400 * (1 - sl) - bounce).toFixed(1)})`);
    const sq = prog(t, SLAM + 0.08, SLAM + 0.3, E.back);
    B.stamp.setAttribute("opacity", prog(t, SLAM + 0.08, SLAM + 0.12).toFixed(3));
    B.stamp.setAttribute("transform", `translate(1320,690) rotate(-9) scale(${lerp(1.9, 0.62, sq).toFixed(3)})`);
    // chip runs, bonks, bounces, sits dizzy
    const runQ = prog(t, 11.75, HIT);
    const back = prog(t, HIT, HIT + 0.7, E.out3);
    const x = t < HIT ? lerp(420, 1106, runQ) : lerp(1106, 900, back);
    const hop = t >= HIT ? Math.sin(Math.PI * Math.min(1, (t - HIT) / 0.6)) * 130 : 0;
    const land = t > HIT + 0.6 ? 1 - sprg(t, HIT + 0.6, 0.6, 0.35, 20) : 0;
    const dizzy = t > HIT + 0.65;
    R.poseChip(B.chip, { x, y: 905 - 102 * 0.82, sc: 0.82, run: t < HIT - 0.02, hop, rot: t >= HIT && t < HIT + 0.6 ? lerp(-30, -360, prog(t, HIT, HIT + 0.6)) : 0, squash: t < HIT + 0.08 && t >= HIT ? 1 : land * 0.6,
      lookX: t < HIT ? 1 : dizzy ? Math.sin(t * 6) * 0.8 : 0, lookY: dizzy ? Math.cos(t * 6) * 0.5 : 0, brow: t < HIT ? 0.5 : -0.9, smile: t < HIT ? 0.7 : -0.6, open: t >= HIT && t < HIT + 0.7 ? 0.9 : 0, squint: t >= HIT && t < HIT + 0.15 ? 1 : 0, seed: 1.1 }, t);
    B.stars.setAttribute("opacity", win(t, HIT + 0.65, 15.7, 0.15, 0.2).toFixed(3));
    [...B.stars.children].forEach((s, i) => { const a = t * 5 + (i * 2 * Math.PI) / 3; s.setAttribute("transform", `translate(${(x + 80 * Math.cos(a)).toFixed(1)},${(905 - 190 + 20 * Math.sin(a)).toFixed(1)}) rotate(${(t * 200).toFixed(0)})`); });
    // tags
    const yq = prog(t, 11.95, 12.35, E.back);
    B.year.setAttribute("opacity", Math.min(prog(t, 11.95, 12.05), 1 - prog(t, 15.4, 15.6)).toFixed(3)); B.year.setAttribute("transform", `translate(185,116) scale(${yq.toFixed(3)}) translate(-185,-116)`);
    const cq = prog(t, SLAM + 0.15, SLAM + 0.45, E.out3);
    B.capt.setAttribute("opacity", Math.min(cq, 1 - prog(t, 15.4, 15.6)).toFixed(3)); B.capt.setAttribute("transform", `translate(${((1 - cq) * -30).toFixed(1)},0)`);
  };
  return B;
};
