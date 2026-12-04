/* Scene G: the investigators' map room. Shot 10 (36.52-43.18 s). Magnifier traces Singapore -> ? -> China, stamp, fairness card. */
window.SETS = window.SETS || {};
window.SETS["map-room"] = function () {
  const R = window.RIG, X = window.FX;
  const { el, txt, hash } = R; const { prog, key, E, cam, lerp, win, shake } = X;
  const INK = R.INK;
  const G = {};
  const TI = CUE("investigating", 38.79), TD = CUE("denies", 40.9) - 0.32; // stamp on 'investigating', fairness card on 'denies'
  // map in its own flat coords (centre 0,0), then squashed onto the table
  const ROUTE = "M-120,250 C-40,170 160,150 150,40 C140,-60 20,-90 -10,-200";

  G.build = function (root) {
    G.g = el("g", {}, root);
    G.L0 = el("g", {}, G.g); G.L2 = el("g", {}, G.g); G.UI = el("g", {}, root);
    el("rect", { x: -900, y: -700, width: 3720, height: 2600, fill: "url(#roomGlow)" }, G.L0);
    // back wall details
    for (let i = 0; i < 4; i++) { const x = 120 + i * 140; el("rect", { x, y: 330, width: 120, height: 300, rx: 6, fill: "#2A2538", stroke: INK, "stroke-width": 5 }, G.L0); for (let k = 0; k < 3; k++) el("rect", { x: x + 16, y: 350 + k * 92, width: 88, height: 70, rx: 4, fill: "#332D44", stroke: INK, "stroke-width": 3 }, G.L0); }
    el("rect", { x: 1260, y: 170, width: 520, height: 90, rx: 10, fill: "#2A2538", stroke: INK, "stroke-width": 5 }, G.L0);
    txt(G.L0, 1520, 228, "U.S. DEPARTMENT OF JUSTICE", 30, { f: "Oswald, sans-serif", w: 600, fill: "#B9A97F", ls: 3 });
    el("circle", { cx: 1520, cy: 380, r: 64, fill: "#E9E2D2", stroke: INK, "stroke-width": 6 }, G.L0);
    G.hands = [el("path", { d: "", stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, G.L0), el("path", { d: "", stroke: "#E0413A", "stroke-width": 4, "stroke-linecap": "round" }, G.L0)];
    // hanging lamp + cone
    el("path", { d: "M960,-200 L960,120", stroke: INK, "stroke-width": 5 }, G.L2);
    el("path", { d: "M860,170 Q960,90 1060,170 Z", fill: "#3E5C46", stroke: INK, "stroke-width": 6 }, G.L2);
    G.cone = el("path", { d: "M880,170 L1040,170 L1560,900 L360,900 Z", fill: "url(#lampCone)" }, G.L2);
    // agents behind the table
    G.chars = el("g", { filter: "url(#boil)" }, G.L2);
    G.a1 = R.makePerson(G.chars, { skin: "#C68B5A", hair: "short", hairCol: "#1F1A18", top: "#fff", jacket: "#1F2436", tie: "#2F6FB0", pants: "#1F2436", label: "DOJ", labelBg: "#FFD04D" });
    G.a2 = R.makePerson(G.chars, { skin: "#F2C9A8", hair: "bun", hairCol: "#7A4A2A", top: "#fff", jacket: "#1F2436", pants: "#1F2436", glasses: true, label: "DOJ", labelBg: "#FFD04D", prop: "notepad" });
    // table
    el("path", { d: "M300,640 L1620,640 L1760,880 L160,880 Z", fill: "#7A5A3E", stroke: INK, "stroke-width": 7 }, G.L2);
    el("path", { d: "M160,880 L1760,880 L1760,930 L160,930 Z", fill: "#5E4430", stroke: INK, "stroke-width": 6 }, G.L2);
    G.map = el("g", {}, G.L2);
    const M = el("g", { transform: "translate(960,760) scale(1,0.42)" }, G.map); G.M = M;
    el("rect", { x: -520, y: -300, width: 1040, height: 600, rx: 10, fill: "#CFE3EA", stroke: INK, "stroke-width": 6 }, M);
    el("path", { d: "M-520,-300 L520,-300 L520,-120 Q300,-60 120,-110 Q-60,-150 -200,-90 Q-380,-60 -520,-130 Z", fill: "#EAD3C9", stroke: INK, "stroke-width": 5 }, M);
    el("path", { d: "M-160,40 Q-60,0 20,60 Q60,140 0,220 Q-40,260 -100,250 Q-160,200 -180,120 Z", fill: "#E6DCC8", stroke: INK, "stroke-width": 5 }, M);
    el("path", { d: "M200,60 Q280,40 330,110 Q300,180 230,160 Z M360,-20 Q420,-40 440,20 Q400,60 360,30 Z", fill: "#E6DCC8", stroke: INK, "stroke-width": 5 }, M);
    txt(M, -10, -220, "CHINA", 70, { f: "Oswald, sans-serif", w: 700, fill: "#9A5A4A", ls: 6 });
    el("circle", { cx: -120, cy: 250, r: 20, fill: "#EF3340", stroke: INK, "stroke-width": 5 }, M);
    txt(M, -120, 300, "SINGAPORE", 40, { f: "Oswald, sans-serif", w: 700, fill: "#C8323A" });
    G.route = el("path", { d: ROUTE, fill: "none", stroke: INK, "stroke-width": 9, "stroke-dasharray": "4 26", "stroke-linecap": "round" }, M);
    G.routeM = el("path", { d: ROUTE, fill: "none", stroke: "none" }, M);
    G.q = el("g", { opacity: 0 }, M); el("circle", { cx: 150, cy: 40, r: 60, fill: "#FFFDF6", stroke: INK, "stroke-width": 6 }, G.q); txt(G.q, 150, 76, "?", 96, { fill: "#E0413A" });
    G.stamp = el("g", { opacity: 0 }, G.L2);
    el("rect", { x: -280, y: -66, width: 560, height: 132, rx: 14, fill: "rgba(255,253,246,0.85)", stroke: "#B32D27", "stroke-width": 9 }, G.stamp);
    txt(G.stamp, 0, 0, "UNDER", 46, { f: "Oswald, sans-serif", w: 700, fill: "#B32D27", ls: 6 }); txt(G.stamp, 0, 48, "INVESTIGATION", 46, { f: "Oswald, sans-serif", w: 700, fill: "#B32D27", ls: 4 });
    // props on table
    el("rect", { x: 1420, y: 700, width: 180, height: 120, rx: 6, fill: "#E9C46A", stroke: INK, "stroke-width": 5, transform: "rotate(-8,1510,760)" }, G.L2);
    el("rect", { x: 1440, y: 690, width: 180, height: 120, rx: 6, fill: "#F2D891", stroke: INK, "stroke-width": 5, transform: "rotate(4,1530,750)" }, G.L2);
    txt(G.L2, 1530, 760, "CASE FILE", 24, { f: "Oswald, sans-serif", w: 700, fill: "#5A4A12" });
    el("path", { d: "M330,760 L370,760 L366,812 L334,812 Z", fill: "#F4EFE6", stroke: INK, "stroke-width": 4 }, G.L2);
    el("path", { d: "M370,770 Q392,772 388,792 Q384,804 368,800", fill: "none", stroke: INK, "stroke-width": 4 }, G.L2);
    // magnifier
    G.mag = el("g", { stroke: INK }, G.L2);
    el("path", { d: "M50,50 L130,130", stroke: "#6B4A2F", "stroke-width": 24, "stroke-linecap": "round" }, G.mag);
    el("circle", { cx: 0, cy: 0, r: 72, fill: "rgba(255,255,255,0.32)", "stroke-width": 11 }, G.mag);
    el("path", { d: "M-36,-26 Q-26,-46 -4,-50", fill: "none", stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round" }, G.mag);
    // fairness card (screen space)
    G.fair = el("g", { opacity: 0 }, G.UI);
    el("rect", { x: 520, y: 60, width: 880, height: 150, rx: 24, fill: "#FFFDF6", stroke: INK, "stroke-width": 6 }, G.fair);
    txt(G.fair, 960, 124, "Megaspeed denies any wrongdoing", 46, { w: 800 });
    txt(G.fair, 960, 178, "No one has been charged", 38, { w: 700, fill: "#2E8B57" });
  };

  G.render = function (t, vis) {
    if (!vis) return;
    const c = { cx: key(t, [[36.52, 960], [40.5, 960], [43.18, 960]]), cy: key(t, [[36.52, 520], [38.0, 600, E.io], [43.18, 640, E.io]]), z: key(t, [[36.52, 1.02], [38.0, 1.16, E.io], [43.18, 1.26, E.io]]) };
    c.sx = shake(t, TI, 0.25, 6, 55);
    cam(G.L0, c, 0.6); cam(G.L2, c, 1);
    G.cone.setAttribute("opacity", (0.85 + 0.06 * Math.sin(t * 2.2)).toFixed(3));
    // clock hands
    const s = t * 6; G.hands[0].setAttribute("d", `M1520,380 L${(1520 + 34 * Math.cos(-1.2)).toFixed(1)},${(380 + 34 * Math.sin(-1.2)).toFixed(1)}`);
    G.hands[1].setAttribute("d", `M1520,380 L${(1520 + 50 * Math.cos(s - Math.PI / 2)).toFixed(1)},${(380 + 50 * Math.sin(s - Math.PI / 2)).toFixed(1)}`);
    // route + magnifier along it (map coords -> world: y squashed 0.42 around 760)
    G.route.setAttribute("stroke-dashoffset", (-t * 40).toFixed(1));
    const L = G.routeM.getTotalLength(); const mq = prog(t, 36.9, 39.9, E.io);
    const p = G.routeM.getPointAtLength(L * (0.05 + 0.5 * mq));
    const wx = 960 + p.x, wy = 760 + p.y * 0.42;
    G.mag.setAttribute("transform", `translate(${(wx - 8).toFixed(1)},${(wy - 30).toFixed(1)}) scale(0.9,0.75)`);
    G.q.setAttribute("opacity", prog(t, 37.5, 37.7).toFixed(3));
    // agents
    R.posePerson(G.a1, { x: 700, y: 760, sc: 1.05, look: [0.6, 0.6], brow: -0.4, smile: -0.2, armF: lerp(-20, -60, prog(t, 36.8, 37.2, E.out3)), talk: t > 40.3 && t < 41.6 ? 0.7 : 0, seed: 3.1 }, t);
    R.posePerson(G.a2, { x: 1250, y: 760, sc: 1.02, flip: false, look: [-0.7, 0.55], brow: -0.6, smile: -0.1, armF: -40, keepProp: 1, nod: t > 38.3 && t < 39.2 ? Math.sin(t * 9) * 3 : 0, seed: 4.2 }, t);
    // stamp
    const sq = prog(t, TI - 0.02, TI + 0.22, E.back);
    G.stamp.setAttribute("opacity", prog(t, TI - 0.02, TI + 0.03).toFixed(3));
    G.stamp.setAttribute("transform", `translate(${1180},${700}) rotate(-8) scale(${lerp(1.9, 0.62, sq).toFixed(3)},${(lerp(1.9, 0.62, sq) * 0.82).toFixed(3)})`);
    // fairness card
    const fq = prog(t, TD - 0.2, TD + 0.2, E.back);
    G.fair.setAttribute("opacity", prog(t, TD - 0.2, TD - 0.08).toFixed(3)); G.fair.setAttribute("transform", `translate(960,135) scale(${fq.toFixed(3)}) translate(-960,-135)`);
  };
  return G;
};
