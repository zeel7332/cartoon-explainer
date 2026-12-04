/* Scene A: Nvidia HQ at night. Shots 1-3 (0-11.8 s) and the empty bookend, shot 11 (43.18-47.4 s). */
window.SETS = window.SETS || {};
window.SETS["night-exterior"] = function () {
  const R = window.RIG, X = window.FX;
  const { el, set, txt, S, hash } = R; const { prog, key, E, cam, win, lerp, clamp, shake, sprg } = X;
  const A = {};
  const INK = R.INK;

  A.build = function (root) {
    const defs = el("defs", {}, root);
    defs.innerHTML = `<filter id="sepiaF"><feColorMatrix type="matrix" values="0.42 0.74 0.18 0 0.02  0.36 0.68 0.16 0 0.01  0.27 0.52 0.12 0 0  0 0 0 1 0"/></filter>
      <clipPath id="doorClip"><rect x="822" y="588" width="276" height="182"/></clipPath>`;
    A.g = el("g", { id: "scA" }, root);
    A.L0 = el("g", {}, A.g); A.L1 = el("g", {}, A.g); A.L2 = el("g", {}, A.g); A.L3 = el("g", {}, A.g);
    // --- sky
    el("rect", { x: -900, y: -700, width: 3720, height: 2600, fill: "url(#nightSky)" }, A.L0);
    A.stars = [];
    for (let i = 0; i < 70; i++) { const x = -300 + hash(i) * 2500, y = -200 + hash(i + 50) * 760; A.stars.push(el("circle", { cx: x.toFixed(0), cy: y.toFixed(0), r: (1.2 + hash(i + 9) * 2.4).toFixed(1), fill: "#F4EFE6" }, A.L0)); }
    el("circle", { cx: 1660, cy: 150, r: 170, fill: "url(#moonGlow)" }, A.L0);
    el("circle", { cx: 1660, cy: 150, r: 54, fill: "#F3EDD5", stroke: INK, "stroke-width": 5 }, A.L0);
    el("circle", { cx: 1642, cy: 140, r: 10, fill: "#E2DABD" }, A.L0); el("circle", { cx: 1676, cy: 168, r: 7, fill: "#E2DABD" }, A.L0);
    // clouds
    for (const [x, y, s] of [[300, 120, 1], [1250, 70, 0.8], [-100, 300, 0.9]]) el("path", { d: `M${x},${y} q${30 * s},-${34 * s} ${70 * s},-${10 * s} q${40 * s},-${30 * s} ${84 * s},${6 * s} q${44 * s},0 ${40 * s},${30 * s} Z`, fill: "#2A3256", stroke: "none", opacity: 0.8 }, A.L0);
    // --- far city
    let fx = -500; let i = 0;
    while (fx < 2400) { const w = 90 + hash(i + 3) * 140, h = 120 + hash(i + 7) * 260; el("rect", { x: fx, y: 760 - h, width: w, height: h + 200, fill: "#1E2545", stroke: "#151A33", "stroke-width": 3 }, A.L1);
      for (let r = 0; r < h / 40 - 1; r++) for (let c = 0; c < w / 34 - 1; c++) if (hash(i * 31 + r * 7 + c) > 0.82) el("rect", { x: fx + 14 + c * 34, y: 780 - h + r * 40, width: 14, height: 18, fill: "#E9C77E", opacity: 0.55 }, A.L1);
      fx += w + 8; i++; }
    // --- main plane: plaza
    el("rect", { x: -900, y: 845, width: 3720, height: 900, fill: "#272D4B" }, A.L2);
    for (let k = -10; k <= 26; k++) { const x0 = 960 + (k - 8) * 230; el("path", { d: `M${(960 + (x0 - 960) * (245 / 480)).toFixed(0)},845 L${(960 + (x0 - 960) * (900 / 480)).toFixed(0)},1500`, stroke: "#22283F", "stroke-width": 4 }, A.L2); }
    for (const y of [880, 935, 1010, 1110, 1250]) el("path", { d: `M-900,${y} L2820,${y}`, stroke: "#22283F", "stroke-width": 4 }, A.L2);
    A.spill = el("path", { d: "M822,845 L1098,845 L1330,1300 L590,1300 Z", fill: "url(#doorLight)", opacity: 0.3 }, A.L2);
    // building
    el("rect", { x: 310, y: 128, width: 1300, height: 40, fill: "#1A1F37", stroke: INK, "stroke-width": 6 }, A.L2);
    el("rect", { x: 330, y: 166, width: 1260, height: 606, fill: "#242B47", stroke: INK, "stroke-width": 6 }, A.L2);
    A.windows = [];
    for (let r = 0; r < 5; r++) for (let c = 0; c < 14; c++) {
      if (r >= 4 && c >= 5 && c <= 8) continue;
      const x = 352 + c * 88, y = 262 + r * 68; const lit = hash(r * 14 + c + 4) > 0.62;
      const w = el("rect", { x, y, width: 74, height: 54, rx: 3, fill: lit ? "#F6D488" : "#2F3861", stroke: "#1A1F37", "stroke-width": 4 }, A.L2);
      if (lit) A.windows.push(w);
      if (lit && hash(r + c * 3) > 0.5) el("path", { d: `M${x + 10},${y + 54} L${x + 10},${y + 30} L${x + 30},${y + 30}`, fill: "none", stroke: "#C9A25C", "stroke-width": 3 }, A.L2);
    }
    el("rect", { x: 560, y: 178, width: 800, height: 64, rx: 10, fill: "#151A2E", stroke: INK, "stroke-width": 5 }, A.L2);
    A.signGlow = el("ellipse", { cx: 960, cy: 210, rx: 420, ry: 110, fill: "url(#greenGlow)" }, A.L2);
    A.sign = txt(A.L2, 960, 232, "NVIDIA", 58, { fill: "#76B900", ls: 18, w: 800 });
    // entrance
    el("rect", { x: 740, y: 556, width: 440, height: 32, rx: 4, fill: "#1A1F37", stroke: INK, "stroke-width": 5 }, A.L2);
    A.lobby = el("g", {}, A.L2);
    el("rect", { x: 822, y: 588, width: 276, height: 182, fill: "#F3DDAA", stroke: "none" }, A.lobby);
    el("rect", { x: 822, y: 588, width: 276, height: 30, fill: "#E9CC8E", stroke: "none" }, A.lobby);
    for (let k = 0; k < 4; k++) el("ellipse", { cx: 852 + k * 72, cy: 600, rx: 18, ry: 5, fill: "#FFF7D8", stroke: "none" }, A.lobby);
    el("path", { d: "M870,770 L870,712 L1050,712 L1050,770", fill: "#B88F55", stroke: INK, "stroke-width": 4 }, A.lobby);
    el("rect", { x: 900, y: 690, width: 120, height: 22, rx: 4, fill: "#76B900", stroke: INK, "stroke-width": 3 }, A.lobby);
    el("path", { d: "M842,770 L846,736 L866,736 L870,770 Z", fill: "#9C6B45", stroke: INK, "stroke-width": 3 }, A.lobby);
    el("path", { d: "M856,736 Q836,700 852,680 M856,736 Q870,694 880,690", fill: "none", stroke: "#3E8E4E", "stroke-width": 6 }, A.lobby);
    A.lobbyDim = el("rect", { x: 822, y: 588, width: 276, height: 182, fill: "#1B2038", opacity: 0 }, A.L2);
    const dg = el("g", { "clip-path": "url(#doorClip)" }, A.L2);
    A.doorL = el("g", {}, dg); A.doorR = el("g", {}, dg);
    for (const [g, x] of [[A.doorL, 822], [A.doorR, 960]]) { el("rect", { x, y: 588, width: 138, height: 182, fill: "rgba(170,205,235,0.38)", stroke: INK, "stroke-width": 5 }, g);
      el("path", { d: `M${x + 20},600 L${x + 52},640 M${x + 34},600 L${x + 80},660`, stroke: "rgba(255,255,255,0.55)", "stroke-width": 4 }, g);
      el("rect", { x: x === 822 ? x + 118 : x + 12, y: 650, width: 8, height: 60, rx: 4, fill: "#C8CCD6", stroke: INK, "stroke-width": 3 }, g); }
    el("rect", { x: 822, y: 588, width: 276, height: 182, fill: "none", stroke: INK, "stroke-width": 6 }, A.L2);
    // steps
    for (const [y, x0, x1, c] of [[770, 700, 1220, "#363D62"], [795, 682, 1238, "#30375A"], [820, 664, 1256, "#2B3254"]]) el("path", { d: `M${x0},${y} L${x1},${y} L${x1 + 18},${y + 25} L${x0 - 18},${y + 25} Z`, fill: c, stroke: INK, "stroke-width": 4 }, A.L2);
    // planters + trees
    for (const x of [540, 1380]) { R.tree(A.L2, x, 800, 1.15, "#2C5443"); el("path", { d: `M${x - 80},800 L${x + 80},800 L${x + 70},860 L${x - 70},860 Z`, fill: "#3B4266", stroke: INK, "stroke-width": 5 }, A.L2); }
    // lamps
    A.lamps = [R.lamp(A.L2, 330, 900, 330, true), R.lamp(A.L2, 1590, 900, 330, true)];
    // news van
    const van = el("g", { stroke: INK, "stroke-linejoin": "round", transform: "translate(-30,0)" }, A.L2);
    el("path", { d: "M60,900 L60,742 Q60,722 82,722 L330,722 Q352,722 368,744 L420,820 L420,900 Z", fill: "#E8E4DC", "stroke-width": 6 }, van);
    el("path", { d: "M332,738 L362,738 L404,812 L332,812 Z", fill: "#6E8FB5", "stroke-width": 5 }, van);
    el("rect", { x: 60, y: 820, width: 360, height: 30, fill: "#D2453B", "stroke-width": 5 }, van);
    txt(van, 190, 800, "NEWS 7", 48, { f: "Oswald, sans-serif", w: 700, fill: "#D2453B" });
    for (const x of [140, 350]) { el("circle", { cx: x, cy: 900, r: 34, fill: "#24232A", "stroke-width": 6 }, van); el("circle", { cx: x, cy: 900, r: 13, fill: "#9A9AA4", "stroke-width": 4 }, van); }
    el("path", { d: "M150,722 L150,682", "stroke-width": 7 }, van);
    el("path", { d: "M100,690 Q150,600 220,640 Z", fill: "#D9D6CF", "stroke-width": 5, transform: "rotate(-14,150,670)" }, van);
    // characters
    A.chars = el("g", { filter: "url(#boil)" }, A.L2);
    A.backRow = el("g", {}, A.chars);
    A.J = R.makeJensen(A.chars);
    // the box (held)
    const B = el("g", {}, A.J.box); A.heldBox = B;
    A.boxInner = el("g", {}, B);
    drawBoxBack(A.boxInner);
    A.boxChip = R.makeChip(A.boxInner);
    el("path", { d: "M-82,-262 L82,-262 L82,-168 Q0,-162 -82,-168 Z", fill: "#C9915A", "stroke-width": 4 }, B);
    el("path", { d: "M-82,-262 L-96,-284 L-60,-284 L-44,-262 Z M82,-262 L96,-284 L60,-284 L44,-262 Z", fill: "#B8834F", "stroke-width": 4 }, B);
    el("path", { d: "M-74,-236 L74,-236 M-24,-206 L24,-206", stroke: "#A8743F", "stroke-width": 4 }, B);
    // reporters
    A.reps = [
      { o: { skin: "#E8B48C", hair: "short", hairCol: "#3A2A22", top: "#5A7FB0", pants: "#2E3A52", prop: "camera" }, x: 560, y: 905, sc: 0.78, from: -260, d: 6.45, flip: false },
      { o: { skin: "#9C6B4A", hair: "bun", hairCol: "#1F1A18", top: "#fff", jacket: "#C2563E", pants: "#3B3340", prop: "mic", glasses: true, micText: "NEWS 7" }, x: 610, y: 1075, sc: 1.08, from: -300, d: 6.55, flip: false },
      { o: { skin: "#F1CBA4", hair: "curly", hairCol: "#8A5A2E", top: "#E9C46A", pants: "#4A4A58", prop: "camera", cap: true, capCol: "#2F4C8C" }, x: 380, y: 885, sc: 0.72, from: -220, d: 6.7, flip: false },
      { o: { skin: "#C68B5A", hair: "side", hairCol: "#1F1A18", top: "#fff", jacket: "#3D6E5C", tie: "#E9C46A", pants: "#2B2F3E", prop: "mic", micCol: "#2F6FB0", micText: "WNN" }, x: 1310, y: 1075, sc: 1.08, from: 2220, d: 6.5, flip: true },
      { o: { skin: "#F2C9A8", hair: "long", hairCol: "#2A1E1A", top: "#8E5BA8", pants: "#2E2E3A", prop: "camera" }, x: 1360, y: 905, sc: 0.78, from: 2200, d: 6.6, flip: true },
      { o: { skin: "#B9835C", hair: "short", hairCol: "#2A211C", top: "#D9D4C8", pants: "#3A4560", prop: "phone", glasses: true }, x: 1540, y: 885, sc: 0.72, from: 2140, d: 6.75, flip: true },
    ];
    // paint order: back row first
    [2, 5, 0, 4].forEach((k) => { A.reps[k].P = R.makePerson(A.backRow, A.reps[k].o); }); [1, 3].forEach((k) => { A.reps[k].P = R.makePerson(A.frontRow, A.reps[k].o); });
    // dropped box + spill (world space)
    A.drop = el("g", {}, A.chars);
    A.dropPhoto = el("g", {}, A.drop); photoFrame(A.dropPhoto);
    A.dropBox = el("g", {}, A.drop);
    const db = el("g", {}, A.dropBox);
    el("path", { d: "M-82,-100 L82,-100 L82,-4 Q0,2 -82,-4 Z", fill: "#C9915A", stroke: INK, "stroke-width": 4 }, db);
    el("path", { d: "M-82,-100 L-104,-128 L-62,-128 L-44,-100 Z M82,-100 L108,-120 L66,-126 L44,-100 Z", fill: "#B8834F", stroke: INK, "stroke-width": 4 }, db);
    el("path", { d: "M-74,-74 L74,-74", stroke: "#A8743F", "stroke-width": 4 }, db);
    A.chip = R.makeChip(A.chars);
    A.frontRow = el("g", {}, A.chars);
    A.q = el("g", { opacity: 0 }, A.chars);
    el("circle", { cx: 0, cy: 0, r: 46, fill: "#FFFDF6", stroke: INK, "stroke-width": 5 }, A.q); el("path", { d: "M-34,30 L-46,52 L-14,40 Z", fill: "#FFFDF6", stroke: INK, "stroke-width": 5 }, A.q);
    txt(A.q, 0, 22, "?", 64, { fill: "#E0413A" });
    // newspaper for the bookend
    A.paper = el("g", {}, A.chars); newspaper(A.paper);
    // spotlight for the bookend
    A.spot = el("g", { opacity: 0 }, A.L2);
    el("path", { d: "M900,-200 L1020,-200 L1180,900 L740,900 Z", fill: "url(#spotCone)" }, A.spot);
    el("ellipse", { cx: 960, cy: 880, rx: 230, ry: 36, fill: "#FFF1C4", opacity: 0.45 }, A.spot);
    // foreground bushes
    for (const [x, y, s] of [[-60, 1130, 1.5], [2000, 1140, 1.6]]) el("path", { d: `M${x - 260 * s},${y} Q${x - 230 * s},${y - 170 * s} ${x - 90 * s},${y - 150 * s} Q${x - 30 * s},${y - 250 * s} ${x + 80 * s},${y - 170 * s} Q${x + 210 * s},${y - 190 * s} ${x + 240 * s},${y} Z`, fill: "#161B2E", stroke: INK, "stroke-width": 6 }, A.L3);
    // memory card (screen space, handled by film overlay layer)
    A.mem = buildMemory(root);
  };

  function drawBoxBack(g) {
    const pf = el("g", { transform: "translate(-34,-270) rotate(-10)" }, g);
    el("rect", { x: -30, y: -40, width: 60, height: 74, rx: 4, fill: "#E9E2D2", stroke: INK, "stroke-width": 4 }, pf);
    el("rect", { x: -22, y: -32, width: 44, height: 50, fill: "#9CC3DA", stroke: INK, "stroke-width": 2.5 }, pf);
    el("circle", { cx: -6, cy: -12, r: 7, fill: "#F1CBA4", stroke: INK, "stroke-width": 2 }, pf); el("circle", { cx: 8, cy: -10, r: 7, fill: "#E8B48C", stroke: INK, "stroke-width": 2 }, pf);
    el("path", { d: "M44,-262 Q30,-320 52,-330 M52,-262 Q66,-312 88,-316", fill: "none", stroke: "#3E8E4E", "stroke-width": 7 }, g);
    el("ellipse", { cx: 54, cy: -326, rx: 12, ry: 20, fill: "#45B072", stroke: INK, "stroke-width": 3, transform: "rotate(30,54,-326)" }, g);
    el("ellipse", { cx: 88, cy: -314, rx: 11, ry: 18, fill: "#45B072", stroke: INK, "stroke-width": 3, transform: "rotate(70,88,-314)" }, g);
  }
  function photoFrame(g) {
    el("rect", { x: -34, y: -84, width: 68, height: 84, rx: 4, fill: "#E9E2D2", stroke: INK, "stroke-width": 4 }, g);
    el("rect", { x: -25, y: -75, width: 50, height: 58, fill: "#9CC3DA", stroke: INK, "stroke-width": 2.5 }, g);
    el("circle", { cx: -7, cy: -52, r: 8, fill: "#F1CBA4", stroke: INK, "stroke-width": 2 }, g); el("circle", { cx: 9, cy: -50, r: 8, fill: "#E8B48C", stroke: INK, "stroke-width": 2 }, g);
  }
  function newspaper(g) {
    const p = el("g", {}, g); A.paperInner = p;
    el("path", { d: "M-130,-90 L130,-96 L134,92 L-126,96 Z", fill: "#F2EEE4", stroke: INK, "stroke-width": 4 }, p);
    txt(p, 0, -58, "THE DAILY WIRE", 18, { f: "Oswald, sans-serif", w: 600, fill: "#6B655B", ls: 3 });
    el("path", { d: "M-112,-48 L112,-50", stroke: INK, "stroke-width": 2 }, p);
    txt(p, 0, -6, "AFFAIR!", 50, { f: "Oswald, sans-serif", w: 700 });
    for (let k = 0; k < 4; k++) el("path", { d: `M-110,${22 + k * 16} L${k % 2 ? 40 : 110},${22 + k * 16}`, stroke: "#B5AFA3", "stroke-width": 5 }, p);
  }
  function buildMemory(root) {
    const M = el("g", { opacity: 0 }, root);
    const card = el("g", {}, M); A.memCard = card;
    el("rect", { x: -300, y: -230, width: 600, height: 470, rx: 8, fill: "#FBF7EC", stroke: INK, "stroke-width": 6 }, card);
    const pic = el("g", { filter: "url(#sepiaF)" }, card);
    el("rect", { x: -270, y: -200, width: 540, height: 340, fill: "#F3D9A6", stroke: INK, "stroke-width": 4 }, pic);
    el("rect", { x: -200, y: -180, width: 400, height: 130, rx: 8, fill: "#BFE0EE", stroke: INK, "stroke-width": 4 }, pic);
    el("path", { d: "M-200,-110 L200,-110 M0,-180 L0,-50", stroke: INK, "stroke-width": 4 }, pic);
    txt(pic, -100, -128, "DINER", 34, { f: "Oswald, sans-serif", w: 700, fill: "#D2453B", ls: 4 });
    el("path", { d: "M-270,140 L-270,-20 Q-270,-40 -248,-40 L-200,-40 L-200,140 Z M270,140 L270,-20 Q270,-40 248,-40 L200,-40 L200,140 Z", fill: "#D2453B", stroke: INK, "stroke-width": 4 }, pic);
    const ppl = [
      { skin: "#F1CBA4", hair: "side", hairCol: "#1F1A18", top: "#F2F2F2", pants: "#3A4560", glasses: true, x: -110 },
      { skin: "#F2C9A8", hair: "short", hairCol: "#5A3E2A", top: "#8BA9C9", pants: "#3A4560", x: 10, beard: true },
      { skin: "#E8B48C", hair: "curly", hairCol: "#3A2A22", top: "#C9A86E", pants: "#3A4560", x: 120 },
    ].map((o) => { const P = R.makePerson(pic, o); return { P, o }; });
    A.memPpl = ppl;
    el("path", { d: "M-190,70 L190,70 L190,96 L-190,96 Z", fill: "#EFE6D2", stroke: INK, "stroke-width": 4 }, pic);
    el("path", { d: "M-20,96 L-20,140 M20,96 L20,140", stroke: INK, "stroke-width": 6 }, pic);
    for (const x of [-130, 70]) { el("rect", { x, y: 38, width: 26, height: 32, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 3 }, pic); el("path", { d: `M${x + 6},34 Q${x + 4},24 ${x + 10},18`, fill: "none", stroke: "#B5AFA3", "stroke-width": 3 }, pic); }
    el("path", { d: "M-40,52 L30,48 L36,70 L-36,70 Z", fill: "#FFFDF6", stroke: INK, "stroke-width": 3 }, pic);
    txt(pic, -2, 66, "GPU?", 18, { f: "Caveat, cursive", w: 700, fill: "#2F6FB0" });
    txt(card, -150, 205, "1993", 56, { f: "Caveat, cursive", w: 700, fill: "#2A2630" });
    txt(card, 90, 200, "it started in a Denny's booth", 32, { f: "Caveat, cursive", w: 700, fill: "#6B655B" });
    return M;
  }

  // --- camera path for shots 1-3
  function camA(t) {
    if (t >= 40) return { cx: key(t, [[43.18, 960], [47.4, 962]]), cy: key(t, [[43.18, 700], [44.6, 760, E.io], [47.4, 770, E.io]]), z: key(t, [[43.18, 1.18], [44.6, 1.45, E.io], [47.4, 1.9, E.io]]) };
    const c = {
      cx: key(t, [[0, 960], [8.8, 960], [9.45, 1010, E.io3], [11.3, 1040, E.lin], [11.8, 1900, E.in3]]),
      cy: key(t, [[0, 560], [3.4, 640, E.io], [6.4, 650, E.lin], [7.2, 690, E.out3], [8.8, 690], [9.45, 950, E.io3], [11.8, 955]]),
      z: key(t, [[0, 1.0], [3.4, 1.32, E.io], [6.4, 1.55, E.io], [7.2, 1.22, E.out3], [8.8, 1.24], [9.45, 2.7, E.io3], [11.3, 2.85, E.lin]]),
    };
    let fl = 0; for (const tf of FLASHES) fl += shake(t, tf, 0.12, 2.5, 80);
    c.sx = fl + shake(t, 8.75, 0.25, 7, 70); c.sy = shake(t, 8.75, 0.3, 9, 60);
    return c;
  }
  const FLASHES = [6.95, 7.2, 7.38, 7.62, 7.8, 8.05, 8.22, 8.48, 8.7];
  A.flashAt = (t) => { let f = 0; FLASHES.forEach((tf, i) => { const d = t - tf; if (d >= 0 && d < 0.18) f = Math.max(f, 1 - d / 0.18); }); return f; };

  A.render = function (t, vis) {
    if (!vis) return;
    const c = camA(t);
    cam(A.L0, c, 0.12); cam(A.L1, c, 0.45); cam(A.L2, c, 1); cam(A.L3, c, 1.22);
    A.stars.forEach((s, i) => s.setAttribute("opacity", (0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * (1.3 + hash(i) * 2) + i))).toFixed(2)));
    A.signGlow.setAttribute("opacity", (0.85 + 0.15 * Math.sin(t * 2.2)).toFixed(2));
    const empty = t >= 40;
    // doors
    const open = empty ? 0 : key(t, [[0.35, 0], [1.1, 1, E.io], [3.6, 1], [4.3, 0, E.io]]);
    A.doorL.setAttribute("transform", `translate(${(-130 * open).toFixed(1)},0)`); A.doorR.setAttribute("transform", `translate(${(130 * open).toFixed(1)},0)`);
    A.spill.setAttribute("opacity", (empty ? 0.12 : 0.3 + 0.5 * open).toFixed(2));
    A.lobbyDim.setAttribute("opacity", empty ? 0.62 : 0);
    A.windows.forEach((w, k) => w.setAttribute("opacity", empty && k % 3 ? 0.25 : 1));

    // --- Jensen
    const walkP = prog(t, 1.0, 3.5);
    const jx = 960, jy = lerp(774, 930, E.io(walkP)), jsc = lerp(0.56, 0.82, E.io(walkP));
    const walking = walkP > 0 && walkP < 1;
    const flash = A.flashAt(t);
    const shock = prog(t, 6.62, 6.9, E.out3);
    const dropT = 8.45;
    const held = t < dropT;
    const memo = win(t, 3.95, 6.5, 0.4, 0.3);
    const afterDrop = prog(t, dropT, dropT + 0.25, E.out3);
    const J = A.J;
    R.poseJensen(J, {
      x: jx, y: jy, sc: jsc, walk: walking, wph: t * 8.2, seed: 0.4, a: empty ? 0 : 1,
      armL: held ? { u: 4 - shock * 4, f: -24, fs: 0.6 } : { u: lerp(4, 34, afterDrop), f: lerp(-24, 96, afterDrop), fs: 1 },
      armR: held ? { u: 4 - shock * 4, f: -24, fs: 0.6 } : { u: lerp(4, 30, afterDrop), f: lerp(-24, 100, afterDrop), fs: 1 },
      tilt: memo * -5 + shock * (Math.sin(t * 7) * 2), headDrop: memo * 3, look: shock > 0 ? [Math.sin(t * 5.3) * 0.9, 0] : [0, memo * 0.8],
      smile: shock > 0 ? lerp(0.35, -0.8, shock) : lerp(0.2, 0.55, memo), open: (shock > 0 && t < 7.3 ? 0.35 * shock : 0) + (afterDrop > 0 ? 0.45 * afterDrop : 0),
      brow: shock > 0 ? -0.9 * shock : 0.15 * memo, sweat: prog(t, 7.0, 7.3), lean: -shock * 2.5, squash: shock > 0 && t < 7.0 ? Math.sin(Math.PI * prog(t, 6.62, 7.0)) * 1.2 : 0,
      blink: flash > 0.6 ? 1 : undefined, squint: flash * 0.5,
    }, t);
    A.heldBox.setAttribute("opacity", held && !empty ? 1 : 0);
    A.heldBox.setAttribute("transform", `translate(0,${(Math.sin(t * 8.2) * (walking ? 3 : 0) + (shock > 0 ? Math.sin(t * 40) * 2 * shock : 0)).toFixed(1)})`);
    // the chip peeking from the box: eyes over the rim
    const peek = key(t, [[1.6, 0], [2.0, 1, E.out3], [3.4, 1], [3.6, 0.6], [6.5, 0.6], [6.7, 0, E.in2]]);
    R.poseChip(A.boxChip, { x: 30, y: -222 - 52 * peek, sc: 0.36, lookX: Math.sin(t * 1.7) * 0.8, lookY: -0.2, brow: 0.3, smile: 0.4 }, t);
    // dropped box
    if (!held && !empty) {
      const q = prog(t, dropT, dropT + 0.3, E.in2);
      const bx = jx + lerp(0, 46, q), by = lerp(jy - 219 * jsc + 98 * jsc, jy + 22, q);
      const land = t > dropT + 0.3 ? sprg(t, dropT + 0.3, 0.6, 0.35, 22) : 0;
      const sq = t > dropT + 0.3 ? (1 - land) * 0.25 : 0;
      A.drop.setAttribute("opacity", 1);
      A.dropBox.setAttribute("transform", `translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${lerp(0, 14, q).toFixed(1)}) scale(${(jsc * (1 + sq)).toFixed(3)},${(jsc * (1 - sq)).toFixed(3)})`);
      const pq = prog(t, dropT + 0.3, dropT + 0.75, E.out3);
      A.dropPhoto.setAttribute("transform", `translate(${(bx - 40 - 110 * pq).toFixed(1)},${(jy + 26).toFixed(1)}) rotate(${(-10 - 70 * pq).toFixed(1)}) scale(${jsc.toFixed(3)})`);
      A.dropPhoto.setAttribute("opacity", pq > 0 ? 1 : 0);
    } else A.drop.setAttribute("opacity", 0);
    // the chip out of the box (shot 3) and in the bookend (shot 11)
    if (!empty) {
      const out = t >= dropT + 0.3;
      const hopQ = prog(t, 8.78, 9.35);
      const cx0 = jx + 46 + lerp(0, 70, hopQ), runQ = prog(t, 11.2, 11.8, E.in2);
      const groundY = jy + 26 - 102 * 0.42;
      const stand = prog(t, 9.6, 9.9, E.out3);
      const lookPhase = t < 10.0 ? -0.6 : t < 10.25 ? 0.7 : 0;
      R.poseChip(A.chip, {
        x: cx0 + runQ * 900, y: groundY - Math.sin(Math.PI * hopQ) * 140, sc: 0.42, a: out ? 1 : 0,
        rot: t < 9.35 ? lerp(-200, 0, hopQ) : t < 9.6 ? 0 : 0, squash: t > 9.35 && t < 9.6 ? Math.sin(Math.PI * prog(t, 9.35, 9.6)) * 0.8 : 0,
        lookX: t > 10.25 && t < 11.15 ? 0 : (t >= 11.15 ? 1 : lookPhase), lookY: t > 10.25 && t < 11.15 ? 0.1 : 0,
        brow: t > 10.2 ? 0.9 : -0.3 * stand, smile: t > 10.25 && t < 11.15 ? -0.1 : (t >= 11.15 ? 0.6 : 0.2), open: t > 10.25 && t < 11.0 ? 0.55 : 0,
        run: t > 11.2, blink: t > 9.35 && t < 9.5 ? 1 : undefined, seed: 0.2,
      }, t);
      const qq = prog(t, 10.42, 10.7, E.back), qo = Math.min(prog(t, 10.42, 10.52), 1 - prog(t, 11.08, 11.2));
      A.q.setAttribute("opacity", qo.toFixed(3)); A.q.setAttribute("transform", `translate(${(cx0 + 52).toFixed(1)},${(groundY - 88).toFixed(1)}) scale(${(0.55 * qq).toFixed(3)})`);
    } else {
      A.q.setAttribute("opacity", 0);
      const q = prog(t, 44.15, 45.6, E.out3);
      const walk = t > 44.15 && t < 45.55;
      R.poseChip(A.chip, { x: lerp(560, 960, q), y: 872 - 102 * 0.68, sc: 0.68, a: t > 44.1 ? 1 : 0, walk, lookX: walk ? 1 : 0, lookY: walk ? 0 : -0.15,
        brow: t > 45.7 ? 0.6 : 0.2, smile: t > 45.7 ? 0.75 : 0.4, glow: prog(t, CUE("chips", 45.51) - 0.06, CUE("chips", 45.51) + 0.4) * 0.8, seed: 0.9 }, t);
    }
    // newspaper (bookend)
    if (empty) {
      const q = prog(t, 43.2, 45.0);
      const px = lerp(1900, 120, q), py = 960 - Math.abs(Math.sin(q * 9)) * 70;
      A.paper.setAttribute("opacity", q > 0 && q < 1 ? 1 : 0);
      A.paper.setAttribute("transform", `translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${(Math.sin(q * 11) * 22 - 8).toFixed(1)}) scale(${(0.75 * (0.75 + 0.25 * Math.cos(q * 17))).toFixed(3)},0.75)`);
    } else A.paper.setAttribute("opacity", 0);
    A.spot.setAttribute("opacity", empty ? (prog(t, CUE("chips", 45.51) - 0.11, CUE("chips", 45.51) + 0.09) * (0.92 + 0.08 * Math.sin(t * 30))).toFixed(3) : 0);
    // reporters
    A.reps.forEach((r, k) => {
      const q = prog(t, r.d, r.d + 0.75, E.out3);
      const running = q > 0 && q < 0.98;
      const fl = (k === 0 || k === 2 || k === 4) ? A.flashAt(t - k * 0.04) : 0;
      R.posePerson(r.P, { x: lerp(r.from, r.x, q), y: r.y, sc: r.sc, flip: r.flip, walk: running, run: running, a: empty ? 0 : (t > r.d ? 1 : 0),
        armF: r.o.prop === "mic" ? lerp(-10, -132, prog(t, r.d + 0.6, r.d + 0.9, E.back)) : r.o.prop === "camera" ? lerp(-10, -150, prog(t, r.d + 0.55, r.d + 0.85, E.out3)) : -60,
        keepProp: 1, look: [0.9, -0.25], brow: 0.5, talk: r.o.prop === "mic" && t > r.d + 0.9 && t < 8.9 ? 1 : 0, flash: fl, seed: k * 1.3, lean: running ? 0 : 3 }, t);
    });
    // memory card (screen space)
    const mIn = prog(t, 3.9, 4.45, E.back), mOut = prog(t, 6.3, 6.6, E.in3);
    const mo = Math.min(prog(t, 3.9, 4.05), 1 - mOut);
    A.mem.setAttribute("opacity", mo.toFixed(3));
    const ms = lerp(0.15, 0.82, mIn) * lerp(1, 1.08, prog(t, 4.1, 6.3)) * lerp(1, 0.2, mOut);
    A.mem.setAttribute("transform", `translate(${lerp(1000, 1420, mIn).toFixed(1)},${lerp(720, 360, mIn).toFixed(1)}) rotate(${(lerp(-20, 4, mIn) - 3 * prog(t, 4.1, 6.3, E.io)).toFixed(2)}) scale(${ms.toFixed(3)})`);
    A.memPpl.forEach(({ P, o }, k) => R.posePerson(P, { x: o.x, y: 96, sc: 0.62, look: [k === 0 ? 0.8 : -0.6, 0.2], talk: k === 1 ? 0.8 : 0, smile: 0.6, brow: 0.4, armF: k === 0 ? -70 : -30, seed: k }, t));
  };
  return A;
};
