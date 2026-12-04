/* Scene D: split-flap board. Shot 7 (21.8-27.16 s). Row #2 flips to SINGAPORE; then the size comparison. */
window.SETS = window.SETS || {};
window.SETS["flap-board"] = function () {
  const R = window.RIG, X = window.FX;
  const { el, txt, hash } = R; const { prog, key, E, cam, lerp, win, shake, sprg } = X;
  const INK = R.INK;
  const D = {};
  const TS = CUE("singapore", 25.3), TSM = CUE("smaller", 26.0); // row lands on 'Singapore', size card on 'smaller'
  const GLY = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const TW = 92, TH = 124, GAP = 10, X0 = 590;
  const ROWS = [
    { y: 300, rank: "01", word: "USA", start: 22.0, dim: false, flag: "us" },
    { y: 460, rank: "02", word: "SINGAPORE", start: TS - 0.62, dim: false, flag: "sg", pre: "?????????", preStart: 22.25 },
    { y: 620, rank: "03", word: "TAIWAN", start: 22.4, dim: true, flag: null },
  ];

  D.build = function (root) {
    D.g = el("g", {}, root);
    D.L0 = el("g", {}, D.g); D.L2 = el("g", {}, D.g);
    el("rect", { x: -900, y: -700, width: 3720, height: 2600, fill: "#151A2E" }, D.L0);
    el("ellipse", { cx: 960, cy: 470, rx: 900, ry: 520, fill: "#232A4A", opacity: 0.55 }, D.L0);
    for (let i = 0; i < 30; i++) el("circle", { cx: (hash(i) * 2400 - 240).toFixed(0), cy: (hash(i + 40) * 1500 - 200).toFixed(0), r: 2 + hash(i + 3) * 3, fill: "#2E3660" }, D.L0);
    // board housing
    const H = el("g", { stroke: INK, "stroke-linejoin": "round" }, D.L2);
    el("rect", { x: 300, y: 140, width: 1320, height: 650, rx: 26, fill: "#0E111F", "stroke-width": 9 }, H);
    el("rect", { x: 326, y: 166, width: 1268, height: 598, rx: 16, fill: "#1A1E33", "stroke-width": 4 }, H);
    for (const [x, y] of [[340, 180], [1580, 180], [340, 750], [1580, 750]]) el("circle", { cx: x, cy: y, r: 7, fill: "#3A4060", "stroke-width": 3 }, H);
    el("rect", { x: 360, y: 186, width: 1200, height: 82, rx: 10, fill: "#FFD04D", "stroke-width": 5 }, H);
    txt(H, 400, 244, "NVIDIA SALES BY COUNTRY", 46, { a: "start", f: "Oswald, sans-serif", w: 700, ls: 3 });
    txt(H, 1530, 240, "FY2025 · where customers were billed", 26, { a: "end", w: 700, fill: "#5A4A12" });
    D.rows = ROWS.map((r) => {
      const g = el("g", {}, D.L2);
      const tiles = [];
      const mk = (x) => { const tg = el("g", { transform: `translate(${x},${r.y})` }, g);
        el("rect", { x: 0, y: 0, width: TW, height: TH, rx: 9, fill: "#262B44", stroke: "#0A0C16", "stroke-width": 4 }, tg);
        const tx = txt(tg, TW / 2, TH / 2 + 31, "", 88, { fill: "#F4EFE6", f: "Oswald, sans-serif", w: 600 });
        el("path", { d: `M3,${TH / 2} L${TW - 3},${TH / 2}`, stroke: "#0A0C16", "stroke-width": 4 }, tg);
        const flap = el("rect", { x: 2, y: 2, width: TW - 4, height: TH / 2 - 2, rx: 7, fill: "#323857", opacity: 0 }, tg);
        return { tg, tx, flap }; };
      const rank = [mk(370), mk(370 + TW + GAP)];
      for (let i = 0; i < 9; i++) tiles.push(mk(X0 + i * (TW + GAP)));
      const flag = el("g", { opacity: 0 }, g);
      if (r.flag === "us") R.usFlag(flag, 1530 - 20, r.y + 34, 90); else if (r.flag === "sg") R.sgFlag(flag, 1530 - 20, r.y + 32, 90);
      const glow = el("rect", { x: 352, y: r.y - 12, width: 1216, height: TH + 24, rx: 16, fill: "none", stroke: "#FFD04D", "stroke-width": 7, opacity: 0 }, g);
      g.insertBefore(glow, g.firstChild);
      return { r, g, rank, tiles, flag, glow };
    });
    // size comparison (below the board)
    const SZ = el("g", { stroke: INK, "stroke-linejoin": "round" }, D.L2); D.size = SZ;
    el("rect", { x: 420, y: 850, width: 1080, height: 420, rx: 26, fill: "#FFFDF6", "stroke-width": 7 }, SZ);
    txt(SZ, 960, 916, "How big is Singapore?", 44, { w: 800 });
    el("path", { d: "M560,1020 Q575,960 640,950 Q700,930 720,975 Q780,960 800,1010 Q850,1040 820,1110 Q800,1180 720,1180 Q650,1210 600,1160 Q540,1110 560,1020 Z", fill: "none", stroke: "#2F6FB0", "stroke-width": 6, "stroke-dasharray": "14 10" }, SZ);
    txt(SZ, 690, 1232, "New York City ≈ 780 km²", 30, { w: 700, fill: "#2F6FB0" });
    el("path", { d: "M1060,1080 Q1070,1010 1150,1000 Q1240,972 1320,1008 Q1390,1030 1385,1090 Q1375,1150 1290,1158 Q1200,1178 1120,1150 Q1050,1126 1060,1080 Z", fill: "#EF3340", "stroke-width": 6 }, SZ);
    txt(SZ, 1222, 1232, "Singapore ≈ 735 km²", 30, { w: 700, fill: "#C8323A" });
    txt(SZ, 960, 1090, "<", 70, { w: 800, fill: "#9A9389" });
  };

  function setTile(T, ch, flipping, t, k) {
    if (T.tx.textContent !== ch) T.tx.textContent = ch;
    T.flap.setAttribute("opacity", flipping ? (0.5 + 0.5 * Math.sin(t * 60 + k)).toFixed(2) : 0);
  }
  function wordAt(r, t) { return r.word.padEnd(9, " "); }

  D.render = function (t, vis) {
    if (!vis) return;
    const c = { cx: 960, cy: key(t, [[21.8, 470], [TSM - 0.15, 470], [TSM + 0.55, 760, E.io], [27.16, 770]]), z: key(t, [[21.8, 1.16], [22.6, 1.0, E.out3], [TS, 1.04, E.lin], [TSM - 0.15, 1.05], [TSM + 0.55, 1.0, E.io]]) };
    c.sx = shake(t, TS, 0.3, 8, 55) + (t > 26.95 ? -900 * prog(t, 26.95, 27.16, E.in3) : 0);
    cam(D.L0, c, 0.5); cam(D.L2, c, 1);
    D.rows.forEach((R2, ri) => {
      const r = R2.r;
      const final = wordAt(r, t);
      R2.tiles.forEach((T, k) => {
        const land = r.start + 0.3 + k * 0.06;
        let ch = " ", flipping = false;
        if (r.pre && t >= r.preStart && t < r.start) { const l2 = r.preStart + 0.2 + k * 0.04; ch = t < l2 ? GLY[Math.floor(hash(k + Math.floor(t * 18)) * 36)] : "?"; flipping = t < l2; }
        else if (t >= r.start) { if (t < land) { ch = GLY[Math.floor(hash(k * 7 + ri + Math.floor(t * 18)) * 36)]; flipping = true; } else ch = final[k]; }
        setTile(T, ch, flipping, t, k);
      });
      R2.rank.forEach((T, k) => setTile(T, t >= r.start - 0.1 || (r.pre && t >= r.preStart) ? r.rank[k] : " ", false, t, k));
      R2.g.setAttribute("opacity", r.dim ? 0.45 : 1);
      const done = r.start + 0.3 + 8 * 0.06;
      R2.flag.setAttribute("opacity", prog(t, done, done + 0.15).toFixed(3));
      if (ri === 1) { const gq = prog(t, TS, TS + 0.25); R2.glow.setAttribute("opacity", (gq * (0.75 + 0.25 * Math.sin(t * 6))).toFixed(3));
        const pop = t > TS ? 1 + 0.035 * (1 - sprg(t, TS, 0.7, 0.35, 18)) * 0 + 0.04 * Math.sin(Math.PI * prog(t, TS, TS + 0.35)) : 1;
        R2.g.setAttribute("transform", `translate(960,${r.y + TH / 2}) scale(${pop.toFixed(3)}) translate(-960,${-(r.y + TH / 2)})`); }
    });
    D.size.setAttribute("opacity", prog(t, TSM - 0.1, TSM + 0.3).toFixed(3));
  };
  return D;
};
