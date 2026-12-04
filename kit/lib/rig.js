/* Reusable 2D puppet rig for the global channel (flat vector caricature style).
   All drawing is SVG built in code; every pose is a pure function of time, so renders are deterministic.
   Exposes window.RIG. Ground is y = 0 for every character. */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#2A2630";
  const f1 = (v) => (+v).toFixed(1);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, q) => a + (b - a) * q;
  function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  const set = (e, a) => { for (const k in a) e.setAttribute(k, a[k]); };
  const S = (fill, w) => ({ fill, stroke: INK, "stroke-width": w === undefined ? 4 : w, "stroke-linejoin": "round", "stroke-linecap": "round" });
  function txt(p, x, y, s, size, o = {}) {
    const e = el("text", { x, y, stroke: o.stroke || "none", "font-size": size, "font-weight": o.w || 800, fill: o.fill || INK, "text-anchor": o.a || "middle", "letter-spacing": o.ls || 0, "font-family": o.f || "Outfit, sans-serif" }, p);
    if (o.op !== undefined) e.setAttribute("opacity", o.op); e.textContent = s; return e;
  }
  function star(cx, cy, r, k = 0.42, n = 5) { let d = ""; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n, rr = i % 2 ? r * k : r; d += (i ? "L" : "M") + f1(cx + rr * Math.cos(a)) + "," + f1(cy + rr * Math.sin(a)); } return d + "Z"; }
  // deterministic hash noise
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // ============ JENSEN (front-facing rig) ============
  const HAND = (skin, skd) => `<path d="M-10,-6 Q-14,8 -11,20 Q-8,28 0,28 Q9,28 11,18 L12,2 Q12,-8 4,-8 Z" fill="${skin}"/>
    <path d="M-10,0 Q-20,4 -18,14 Q-16,18 -11,14" fill="${skin}"/>
    <path d="M-4,14 L-4,24 M2,14 L2,26 M7,13 L7,22" fill="none" stroke-width="2" stroke="${skd}"/>`;

  function makeJensen(parent) {
    const J = {};
    J.root = el("g", { stroke: INK, "stroke-width": 4, "stroke-linejoin": "round", "stroke-linecap": "round" }, parent);
    J.shadow = el("ellipse", { cx: 0, cy: 3, rx: 92, ry: 13, fill: "rgba(0,0,0,0.3)", stroke: "none" }, J.root);
    J.body = el("g", {}, J.root);
    // legs: hip → knee → foot
    J.legs = [-1, 1].map((s) => {
      const hip = el("g", {}, J.body);
      el("path", { d: "M-20,-8 L-19,112 L19,112 L20,-8 Z", fill: "#3A4560" }, hip);
      el("path", { d: s < 0 ? "M-11,30 Q-7,62 -11,96" : "M11,30 Q7,62 11,96", fill: "none", stroke: "#56627E", "stroke-width": 2.5 }, hip);
      const knee = el("g", {}, hip);
      el("path", { d: "M-19,-4 L-17,97 L17,97 L19,-4 Z", fill: "#3A4560" }, knee);
      el("path", { d: s < 0 ? "M-8,20 Q-12,30 -6,40" : "M8,20 Q12,30 6,40", fill: "none", stroke: "#56627E", "stroke-width": 2.2 }, knee);
      el("path", { d: "M19,0 L17,97 L9,97 L11,0 Z", fill: "#2C3550", stroke: "none" }, knee);
      const foot = el("g", {}, knee);
      el("path", { d: s < 0 ? "M-20,-4 Q-36,2 -33,14 Q-30,22 -6,22 L18,22 Q22,10 18,-4 Z" : "M20,-4 Q36,2 33,14 Q30,22 6,22 L-18,22 Q-22,10 -18,-4 Z", fill: "#1C1B20" }, foot);
      el("path", { d: "M-28,17 L28,17", stroke: "#55535C", "stroke-width": 2.5 }, foot);
      return { hip, knee, foot, s };
    });
    // torso (caricature coords shifted by -268)
    J.torso = el("g", { transform: "translate(0,-268)" }, J.body);
    J.torso.innerHTML = `
      <path d="M-12,-136 L-12,-112 Q0,-106 12,-112 L12,-136 Z" fill="#E4B98F"/>
      <path d="M-30,-118 L30,-118 L34,50 L-34,50 Z" fill="#1E1D22"/>
      <path d="M-14,-118 Q0,-108 14,-118" fill="none" stroke="#3A3940" stroke-width="2.5"/>
      <path d="M-64,-110 Q-72,-60 -66,56 L-14,56 L-22,-60 L-24,-120 Q-46,-120 -64,-110 Z" fill="#141317"/>
      <path d="M64,-110 Q72,-60 66,56 L14,56 L22,-60 L24,-120 Q46,-120 64,-110 Z" fill="#141317"/>
      <path d="M40,-100 Q50,-40 48,52 L66,56 Q72,-60 64,-110 Z" fill="#0B0A0D" stroke="none"/>
      <path d="M-24,-120 L-42,-96 L-22,-68 L-30,-56 L-22,-60 Z" fill="#2A2830"/>
      <path d="M24,-120 L42,-96 L22,-68 L30,-56 L22,-60 Z" fill="#2A2830"/>
      <path d="M-54,-94 Q-60,-40 -56,30" fill="none" stroke="#5C5866" stroke-width="3"/>
      <path d="M-44,-80 Q-48,-50 -46,-20" fill="none" stroke="#3E3B46" stroke-width="2"/>
      <path d="M-18,-40 L-17,50" fill="none" stroke="#9D99A6" stroke-width="2.5" stroke-dasharray="3 3"/>
      <path d="M-62,42 L-18,42 M18,42 L62,42" fill="none" stroke="#2E2C34" stroke-width="2.5"/>`;
    J.box = el("g", {}, J.body); // prop layer between torso and arms
    // arms: shoulder → elbow → hand
    J.arms = [-1, 1].map((s) => {
      const sh = el("g", {}, J.body);
      el("path", { d: "M-19,-10 Q-22,50 -16,114 L16,116 Q20,50 17,-12 Q0,-20 -19,-10 Z", fill: "#141317" }, sh);
      el("path", { d: s < 0 ? "M-10,8 Q-13,50 -9,96" : "M10,8 Q13,50 9,96", fill: "none", stroke: "#4A4652", "stroke-width": 2.5 }, sh);
      const el2 = el("g", {}, sh);
      el("path", { d: "M-16,-6 L-14,90 L14,90 L16,-6 Z", fill: "#141317" }, el2);
      el("path", { d: "M-14,84 L14,84", stroke: "#3A3842", "stroke-width": 3 }, el2);
      el("path", { d: s < 0 ? "M-6,10 Q-9,40 -6,70" : "M6,10 Q9,40 6,70", fill: "none", stroke: "#3E3B46", "stroke-width": 2 }, el2);
      const hand = el("g", {}, el2);
      const hi = el("g", { transform: `scale(${s < 0 ? -1.15 : 1.15},1.15)`, "stroke-width": 3 }, hand); hi.innerHTML = HAND("#F1CBA4", "#C99A72");
      const prop = el("g", {}, hand);
      return { sh, el: el2, hand, prop, s };
    });
    // head
    J.headPivot = el("g", {}, J.body);
    J.head = el("g", { transform: "translate(0,-268)" }, J.headPivot);
    J.ears = el("g", {}, J.head);
    J.ears.innerHTML = `<ellipse cx="-55" cy="-174" rx="9" ry="13" fill="#F1CBA4"/><ellipse cx="55" cy="-174" rx="9" ry="13" fill="#F1CBA4"/>
      <path d="M-56,-180 Q-60,-174 -56,-166 M56,-180 Q60,-174 56,-166" fill="none" stroke="#C99A72" stroke-width="2.5"/>`;
    const face = el("g", {}, J.head);
    face.innerHTML = `<path d="M-54,-190 Q-56,-140 -30,-126 Q0,-114 30,-126 Q56,-140 54,-190 Q52,-232 0,-234 Q-52,-232 -54,-190 Z" fill="#F1CBA4"/>
      <path d="M30,-126 Q54,-140 54,-190 L44,-176 Q42,-146 22,-130 Z" fill="#E2B48A" stroke="none"/>`;
    J.cheek = el("g", {}, J.head);
    J.cheek.innerHTML = `<ellipse cx="-34" cy="-150" rx="9" ry="5" fill="#F0A58C" stroke="none" opacity="0.45"/><ellipse cx="34" cy="-150" rx="9" ry="5" fill="#F0A58C" stroke="none" opacity="0.45"/>`;
    J.feat = el("g", {}, J.head);
    J.eyes = el("g", {}, J.feat);
    J.eyes.innerHTML = `<ellipse cx="-25" cy="-175" rx="5.2" ry="5.8" fill="#2A2630" stroke="none"/><ellipse cx="25" cy="-175" rx="5.2" ry="5.8" fill="#2A2630" stroke="none"/>
      <circle cx="-23.4" cy="-177" r="1.7" fill="#fff" stroke="none"/><circle cx="26.6" cy="-177" r="1.7" fill="#fff" stroke="none"/>`;
    J.lids = el("g", {}, J.feat);
    J.lidL = el("path", { d: "", fill: "#F1CBA4", stroke: "none" }, J.lids); J.lidR = el("path", { d: "", fill: "#F1CBA4", stroke: "none" }, J.lids);
    const gl = el("g", {}, J.feat);
    gl.innerHTML = `<rect x="-42" y="-188" width="34" height="24" rx="6" fill="rgba(220,235,255,0.28)"/>
      <rect x="8" y="-188" width="34" height="24" rx="6" fill="rgba(220,235,255,0.28)"/>
      <path d="M-8,-180 Q0,-184 8,-180 M-42,-182 L-54,-180 M42,-182 L54,-180" fill="none" stroke-width="3"/>
      <path d="M-36,-184 L-30,-170 M14,-184 L20,-170" stroke="#FFFFFF" stroke-width="2" opacity="0.7"/>`;
    J.browL = el("path", { d: "", fill: "none", stroke: "#3E3E46", "stroke-width": 5 }, J.feat);
    J.browR = el("path", { d: "", fill: "none", stroke: "#3E3E46", "stroke-width": 5 }, J.feat);
    el("path", { d: "M-2,-168 Q-5,-156 0,-153 Q5,-152 6,-156", fill: "none", "stroke-width": 3 }, J.feat);
    J.mouthLine = el("path", { d: "", fill: "none", "stroke-width": 3.5 }, J.feat);
    J.mouthOpen = el("path", { d: "", fill: "#7A2E33", "stroke-width": 3 }, J.feat);
    J.teeth = el("path", { d: "", fill: "#fff", stroke: "none" }, J.feat);
    el("path", { d: "M-30,-152 Q-32,-142 -26,-136 M30,-152 Q32,-142 26,-136", fill: "none", stroke: "#C99A72", "stroke-width": 2.5 }, J.feat);
    J.hair = el("g", {}, J.head);
    J.hair.innerHTML = `<path d="M-58,-168 Q-68,-224 -38,-252 Q-6,-280 32,-270 Q66,-258 66,-220 Q68,-196 58,-168 Q56,-194 46,-206 Q36,-198 20,-204 Q-6,-214 -30,-208 Q-46,-202 -52,-168 Z" fill="#3E3E46"/>
      <path d="M-48,-206 Q-34,-250 2,-262 Q36,-266 56,-238 Q44,-250 20,-252 Q-14,-248 -30,-218 Z" fill="#55555E" stroke="none"/>
      <path d="M-40,-214 Q-26,-250 8,-260 Q42,-262 56,-234" fill="none" stroke="#B8B8C0" stroke-width="3"/>
      <path d="M-28,-210 Q-12,-238 18,-244 Q44,-242 54,-220" fill="none" stroke="#8E8E98" stroke-width="2.5"/>
      <path d="M-16,-208 Q0,-226 28,-228" fill="none" stroke="#9A9AA4" stroke-width="2"/>
      <path d="M-57,-200 Q-60,-182 -55,-162 L-49,-166 Q-52,-184 -50,-198 Z" fill="#B8B8C0"/>
      <path d="M57,-200 Q60,-182 55,-162 L49,-166 Q52,-184 50,-198 Z" fill="#B8B8C0"/>`;
    J.sweat = el("path", { d: "M64,-228 Q53,-208 64,-201 Q75,-208 64,-228 Z", fill: "#8fd3f4", "stroke-width": 3, opacity: 0 }, J.head);
    J.sweat2 = el("path", { d: "M-66,-214 Q-74,-200 -66,-195 Q-58,-200 -66,-214 Z", fill: "#8fd3f4", "stroke-width": 3, opacity: 0 }, J.head);
    return J;
  }

  /* s: {x, y, sc, walk(0..1 phase active), wph (phase), armL:{u,f,fs}, armR:{u,f,fs}, tilt, nod, turn(-1..1), look(x,y),
         brow(-1 worry .. +1 raised), smile(-1..1), open(0..1), sweat, blink override, lean, squash} */
  function poseJensen(J, s, t) {
    const sc = s.sc || 1, sq = s.squash || 0;
    J.root.setAttribute("transform", `translate(${f1(s.x)},${f1(s.y)}) scale(${(sc * (1 + sq * 0.04)).toFixed(4)},${(sc * (1 - sq * 0.05)).toFixed(4)})`);
    J.root.setAttribute("opacity", s.a === undefined ? 1 : s.a.toFixed(3));
    const walking = !!s.walk; const ph = s.wph !== undefined ? s.wph : t * 8.5;
    const breathe = Math.sin(t * 2.0 + (s.seed || 0)) * 1.6;
    const bob = walking ? -Math.abs(Math.sin(ph)) * 9 : breathe;
    J.body.setAttribute("transform", `translate(0,${f1(bob)}) rotate(${f1(s.lean || 0)},0,0)`);
    J.shadow.setAttribute("rx", f1(92 + (walking ? Math.abs(Math.sin(ph)) * 6 : 0)));
    // legs (front walk = alternating lifts with knee bend)
    J.legs.forEach((L) => {
      const lift = walking ? Math.max(0, Math.sin(ph + (L.s < 0 ? 0 : Math.PI))) : 0;
      L.hip.setAttribute("transform", `translate(${L.s * 21},-228) rotate(${f1(L.s * (s.stance || 2) + (walking ? L.s * lift * 3 : 0))})`);
      L.knee.setAttribute("transform", `translate(0,110) scale(1,${(1 - lift * 0.16).toFixed(3)})`);
      L.foot.setAttribute("transform", `translate(0,97) translate(0,${f1(-lift * 14)})`);
    });
    // arms
    J.arms.forEach((A) => {
      const p = (A.s < 0 ? s.armL : s.armR) || {}; const sw = walking ? Math.sin(ph + (A.s < 0 ? Math.PI : 0)) * 6 : 0;
      const u = (p.u === undefined ? 6 : p.u) + sw, f = p.f === undefined ? -4 : p.f, fs = p.fs === undefined ? 1 : p.fs;
      A.sh.setAttribute("transform", `translate(${A.s * 63},-370) rotate(${f1(-A.s * u)})`);
      A.el.setAttribute("transform", `translate(0,112) rotate(${f1(-A.s * f)}) scale(1,${fs.toFixed(3)})`);
      A.hand.setAttribute("transform", `translate(0,90) rotate(${f1(-A.s * (p.h || 0))}) scale(1,${(1 / fs).toFixed(3)})`);
    });
    // head
    const turn = s.turn || 0, lk = s.look || [0, 0];
    J.headPivot.setAttribute("transform", `rotate(${f1((s.tilt || 0) + (s.nod || 0))},0,-395) translate(0,${f1(s.headDrop || 0)})`);
    J.feat.setAttribute("transform", `translate(${f1(turn * 8)},0)`);
    J.cheek.setAttribute("transform", `translate(${f1(turn * 6)},0)`);
    J.hair.setAttribute("transform", `translate(${f1(-turn * 3)},0)`);
    J.ears.setAttribute("transform", `translate(${f1(-turn * 4)},0)`);
    J.eyes.setAttribute("transform", `translate(${f1(lk[0] * 4)},${f1(lk[1] * 3)})`);
    const blink = s.blink !== undefined ? s.blink : (((t + (s.seed || 0) * 1.7) % 3.4) < 0.13 ? 1 : 0);
    const shut = clamp(Math.max(blink, s.squint || 0), 0, 1);
    const lid = (cx) => `M${cx - 9},-184 L${cx + 9},-184 L${cx + 9},${f1(-184 + 15 * shut)} Q${cx},${f1(-182 + 17 * shut)} ${cx - 9},${f1(-184 + 15 * shut)} Z`;
    set(J.lidL, { d: shut > 0.02 ? lid(-25) : "" }); set(J.lidR, { d: shut > 0.02 ? lid(25) : "" });
    const br = s.brow || 0;
    const brow = (sx) => { const inner = -197 + (br < 0 ? 8 * br : -5 * br), outer = -196 + (br < 0 ? -2 * br : -6 * br); const mid = Math.min(inner, outer) - 6;
      return `M${sx * 11},${f1(inner)} Q${sx * 25},${f1(mid)} ${sx * 38},${f1(outer)}`; };
    set(J.browL, { d: brow(-1) }); set(J.browR, { d: brow(1) });
    const sm = s.smile === undefined ? 0.5 : s.smile, op = s.open || 0, w = 18 + sm * 3;
    if (op < 0.06) {
      set(J.mouthLine, { d: `M${f1(-w)},${f1(-140 - 3 * sm)} Q0,${f1(-140 + 9 * sm)} ${f1(w)},${f1(-140 - 3 * sm)}` }); set(J.mouthOpen, { d: "" }); set(J.teeth, { d: "" });
    } else {
      const y0 = -141 - 3 * sm, lo = -136 + 8 * sm + op * 20;
      set(J.mouthLine, { d: "" });
      set(J.mouthOpen, { d: `M${f1(-w)},${f1(y0)} Q0,${f1(y0 - 3 + (sm < 0 ? -sm * 5 : 0))} ${f1(w)},${f1(y0)} Q0,${f1(lo)} ${f1(-w)},${f1(y0)} Z` });
      set(J.teeth, { d: sm > 0.2 ? `M${f1(-w + 5)},${f1(y0 + 1)} Q0,${f1(y0 - 1)} ${f1(w - 5)},${f1(y0 + 1)} L${f1(w - 7)},${f1(y0 + 5)} Q0,${f1(y0 + 4)} ${f1(-w + 7)},${f1(y0 + 5)} Z` : "" });
    }
    const sw = s.sweat || 0;
    J.sweat.setAttribute("opacity", sw.toFixed(2)); J.sweat.setAttribute("transform", `translate(0,${f1((t * 22) % 16)})`);
    J.sweat2.setAttribute("opacity", (sw > 0.5 ? sw : 0).toFixed(2)); J.sweat2.setAttribute("transform", `translate(0,${f1(((t + 0.4) * 20) % 14)})`);
  }

  // ============ GENERIC PEOPLE (reporters, agents, staff) ============
  // o: {skin, hair, hairCol, top, pants, shoes, tie, jacket, prop, glasses, beard, lanyard, cap, capCol, label}
  function makePerson(parent, o) {
    const P = { o };
    P.root = el("g", { stroke: INK, "stroke-width": 4.5, "stroke-linejoin": "round", "stroke-linecap": "round" }, parent);
    P.shadow = el("ellipse", { cx: 0, cy: 3, rx: 70, ry: 11, fill: "rgba(0,0,0,0.28)", stroke: "none" }, P.root);
    P.body = el("g", {}, P.root);
    P.legs = [-1, 1].map((s) => { const g = el("g", {}, P.body); el("rect", { x: -15, y: 0, width: 30, height: 112, rx: 10, fill: o.pants }, g);
      el("path", { d: "M-20,104 Q-20,124 4,124 L26,124 Q30,110 16,104 Z", fill: o.shoes || "#24232A" }, g); return g; });
    P.armB = el("g", {}, P.body);
    el("rect", { x: -14, y: -6, width: 28, height: 104, rx: 13, fill: o.jacket || o.top }, P.armB);
    el("circle", { cx: 0, cy: 102, r: 13, fill: o.skin }, P.armB);
    el("path", { d: "M-48,-132 Q-52,-80 -46,0 L46,0 Q52,-80 48,-132 Q24,-144 0,-144 Q-24,-144 -48,-132 Z", fill: o.jacket || o.top }, P.body);
    if (o.jacket) { el("path", { d: "M-20,-142 L0,-90 L20,-142 Z", fill: o.top }, P.body); if (o.tie) el("path", { d: "M-6,-136 L6,-136 L9,-80 L0,-68 L-9,-80 Z", fill: o.tie, "stroke-width": 3 }, P.body);
      el("path", { d: "M-22,-142 L-4,-88 L-34,-104 Z M22,-142 L4,-88 L34,-104 Z", fill: o.jacket }, P.body); }
    else el("path", { d: "M-18,-142 Q0,-126 18,-142", fill: "none", "stroke-width": 3.5 }, P.body);
    if (o.lanyard) { el("path", { d: "M-16,-140 L0,-92 L16,-140", fill: "none", stroke: o.lanyard, "stroke-width": 4 }, P.body); el("rect", { x: -13, y: -92, width: 26, height: 32, rx: 3, fill: "#fff", "stroke-width": 3 }, P.body); }
    if (o.label) { el("rect", { x: -40, y: -70, width: 80, height: 30, rx: 5, fill: o.labelBg || "#FFD04D", "stroke-width": 3 }, P.body); txt(P.body, 0, -47, o.label, 22, { f: "Oswald, sans-serif", w: 700 }); }
    el("path", { d: "M28,-138 Q48,-132 48,-110 L46,0 L30,0 Z", fill: "rgba(0,0,0,0.16)", stroke: "none" }, P.body);
    P.head = el("g", {}, P.body);
    el("rect", { x: -11, y: -40, width: 22, height: 30, fill: o.skin }, P.head);
    el("ellipse", { cx: -50, cy: -78, rx: 10, ry: 14, fill: o.skin }, P.head); el("ellipse", { cx: 50, cy: -78, rx: 10, ry: 14, fill: o.skin }, P.head);
    el("ellipse", { cx: 0, cy: -80, rx: 50, ry: 54, fill: o.skin }, P.head);
    el("path", { d: "M18,-128 Q52,-110 49,-74 Q46,-40 12,-28 Q40,-70 18,-128 Z", fill: "rgba(0,0,0,0.09)", stroke: "none" }, P.head);
    P.face = el("g", {}, P.head);
    P.pupils = [-1, 1].map((s) => el("ellipse", { cx: s * 17, cy: -84, rx: 5, ry: 6.5, fill: INK, stroke: "none" }, P.face));
    P.lids = [-1, 1].map((s) => el("rect", { x: s * 17 - 8, y: -93, width: 16, height: 0, fill: o.skin, stroke: "none" }, P.face));
    if (o.glasses) { for (const s of [-1, 1]) el("circle", { cx: s * 18, cy: -84, r: 13, fill: "rgba(255,255,255,0.15)", "stroke-width": 3.5 }, P.face); el("path", { d: "M-5,-85 L5,-85", "stroke-width": 3.5 }, P.face); }
    P.brows = [-1, 1].map(() => el("path", { d: "", fill: "none", stroke: o.hairCol || INK, "stroke-width": 5 }, P.face));
    el("path", { d: "M-2,-74 Q-6,-62 2,-60", fill: "none", "stroke-width": 3 }, P.face);
    P.mouth = el("path", { d: "", fill: "#6E2A30", "stroke-width": 3.5 }, P.face);
    if (o.beard) el("path", { d: "M-44,-70 Q-40,-28 0,-24 Q40,-28 44,-70 Q30,-48 0,-48 Q-30,-48 -44,-70 Z", fill: o.hairCol, "stroke-width": 3 }, P.face);
    const hp = { short: "M-52,-86 Q-58,-140 0,-142 Q58,-140 52,-86 Q46,-112 14,-116 Q-20,-120 -42,-104 Q-50,-96 -52,-86 Z",
      side: "M-52,-80 Q-58,-140 0,-140 Q56,-138 52,-84 Q40,-118 -6,-114 L-24,-100 Q-44,-104 -52,-80 Z",
      bun: "M-52,-78 Q-60,-142 0,-140 Q60,-142 52,-78 Q48,-120 0,-122 Q-48,-120 -52,-78 Z M-18,-150 Q0,-172 18,-150 Q0,-140 -18,-150 Z",
      long: "M-56,-40 Q-66,-142 0,-142 Q66,-142 56,-40 L44,-40 Q46,-110 0,-116 Q-46,-110 -44,-40 Z",
      bald: "M-50,-100 Q-48,-96 -46,-92 M50,-100 Q48,-96 46,-92", curly: "M-54,-84 Q-66,-120 -40,-136 Q-30,-156 -6,-146 Q14,-160 32,-142 Q60,-140 56,-104 Q62,-92 52,-84 Q44,-112 0,-116 Q-44,-112 -54,-84 Z" };
    if (o.hair && o.hair !== "none") el("path", { d: hp[o.hair], fill: o.hair === "bald" ? "none" : o.hairCol }, P.head);
    if (o.cap) { el("path", { d: "M-50,-104 Q-48,-146 0,-146 Q48,-146 50,-104 Z", fill: o.capCol || "#2F4C8C" }, P.head); el("path", { d: "M20,-106 L84,-102 Q84,-94 50,-94 L20,-96 Z", fill: o.capCol || "#2F4C8C" }, P.head); }
    P.armF = el("g", {}, P.body);
    el("rect", { x: -14, y: -6, width: 28, height: 104, rx: 13, fill: o.jacket || o.top }, P.armF);
    P.handF = el("g", { transform: "translate(0,102)" }, P.armF);
    P.prop = el("g", {}, P.handF);
    el("circle", { cx: 0, cy: 0, r: 13, fill: o.skin }, P.handF);
    if (o.prop === "camera") {
      el("rect", { x: -34, y: -40, width: 68, height: 46, rx: 8, fill: "#2C2B33" }, P.prop);
      el("rect", { x: -18, y: -62, width: 36, height: 22, rx: 4, fill: "#3A3942" }, P.prop);
      el("circle", { cx: 6, cy: -17, r: 17, fill: "#16151B" }, P.prop); el("circle", { cx: 6, cy: -17, r: 8, fill: "#5A7DA8", "stroke-width": 3 }, P.prop);
      P.flash = el("g", { opacity: 0 }, P.prop);
      el("circle", { cx: 0, cy: -60, r: 120, fill: "url(#flashGlow)", stroke: "none" }, P.flash);
      el("path", { d: star(0, -60, 70, 0.18, 6), fill: "#FFFFFF", stroke: "none" }, P.flash);
    } else if (o.prop === "mic") {
      el("rect", { x: -5, y: -86, width: 10, height: 80, rx: 4, fill: "#2C2B33" }, P.prop);
      el("rect", { x: -17, y: -76, width: 34, height: 26, rx: 4, fill: o.micCol || "#D2453B", "stroke-width": 3 }, P.prop);
      txt(P.prop, 0, -57, o.micText || "NEWS", 13, { fill: "#fff", f: "Oswald, sans-serif", w: 700 });
      el("circle", { cx: 0, cy: -100, r: 20, fill: "#3A3942" }, P.prop);
      el("path", { d: "M-12,-108 L12,-92 M-12,-94 L12,-108", stroke: "#55545E", "stroke-width": 2 }, P.prop);
    } else if (o.prop === "notepad") {
      el("rect", { x: -26, y: -54, width: 52, height: 62, rx: 4, fill: "#FFFDF6" }, P.prop);
      el("path", { d: "M-16,-38 L16,-38 M-16,-26 L16,-26 M-16,-14 L8,-14", stroke: "#9A9389", "stroke-width": 3 }, P.prop);
    } else if (o.prop === "phone") {
      el("rect", { x: -16, y: -50, width: 32, height: 56, rx: 7, fill: "#24252D" }, P.prop);
      el("rect", { x: -10, y: -44, width: 20, height: 40, rx: 3, fill: "#BFE3FF", stroke: "none" }, P.prop);
    }
    P.texts = [...P.root.querySelectorAll("text")];
    return P;
  }
  /* s: {x,y,sc,flip,walk,wph,run,armF,armB,look:[x,y],brow,smile,open,talk,flash,a,nod,hop,lean,blink,seed} */
  function posePerson(P, s, t) {
    const a = s.a === undefined ? 1 : s.a; P.root.setAttribute("opacity", a.toFixed(3)); P.root.setAttribute("visibility", a < 0.003 ? "hidden" : "visible"); if (a < 0.003) return;
    const sc = s.sc || 1; const ph = s.wph !== undefined ? s.wph : t * (s.run ? 15 : 9.5) + (s.seed || 0) * 3;
    const walking = !!s.walk;
    const bob = walking ? -Math.abs(Math.sin(ph)) * (s.run ? 16 : 9) : Math.sin(t * 2.3 + (s.seed || 0)) * 1.8;
    P.root.setAttribute("transform", `translate(${f1(s.x)},${f1(s.y - (s.hop || 0))}) scale(${f1((s.flip ? -1 : 1) * sc * 1000) / 1000},${sc})`);
    P.body.setAttribute("transform", `translate(0,${f1(bob - 124)}) rotate(${f1((s.lean || 0) + (s.run ? 7 : 0))},0,124)`);
    if (P._flip !== !!s.flip) { P._flip = !!s.flip; P.texts.forEach((tx) => { const x = +tx.getAttribute("x"); tx.setAttribute("transform", P._flip ? `translate(${2 * x},0) scale(-1,1)` : ""); }); }
    const sw = walking ? Math.sin(ph) * (s.run ? 34 : 22) : 0;
    P.legs[0].setAttribute("transform", `translate(-17,0) rotate(${f1(sw)})`); P.legs[1].setAttribute("transform", `translate(17,0) rotate(${f1(-sw)})`);
    const as = walking ? Math.sin(ph) * (s.run ? 40 : 20) : 0;
    P.armB.setAttribute("transform", `translate(-40,-132) rotate(${f1((s.armB || 6) - as)})`);
    P.armF.setAttribute("transform", `translate(40,-132) rotate(${f1((s.armF === undefined ? -6 : s.armF) + (s.armFfree ? as : 0))})`);
    P.handF.setAttribute("transform", `translate(0,102) rotate(${f1(-(s.armF || 0) * (s.keepProp ? 1 : 0))})`);
    P.head.setAttribute("transform", `translate(0,-112) rotate(${f1(s.nod || 0)},0,-30)`);
    const lk = s.look || [0.6, 0];
    P.face.setAttribute("transform", `translate(${f1(lk[0] * 9)},${f1(lk[1] * 5)})`);
    P.pupils.forEach((p, i) => set(p, { cx: f1((i ? 17 : -17) + lk[0] * 3), cy: f1(-84 + lk[1] * 3) }));
    const blink = ((t + (s.seed || 0) * 1.3) % 3.1) < 0.12 ? 1 : (s.blink || 0);
    P.lids.forEach((l) => set(l, { height: f1(15 * blink) }));
    const br = s.brow || 0;
    P.brows.forEach((b, i) => { const sx = i ? 1 : -1; set(b, { d: `M${sx * 7},${f1(-104 + (br < 0 ? 6 * br : -3 * br))} L${sx * 28},${f1(-106 - (br < 0 ? 2 * br : 4 * br))}` }); });
    const sm = s.smile === undefined ? 0.3 : s.smile; const op = s.talk ? (0.35 + 0.35 * Math.sin(t * 23 + (s.seed || 0) * 5)) * s.talk : (s.open || 0);
    set(P.mouth, { d: `M-14,${f1(-50 - sm * 3)} Q0,${f1(-46 + sm * 7 + op * 16)} 14,${f1(-50 - sm * 3)} Q0,${f1(-50 + (op > 0.05 ? -2 : 3 * Math.max(sm, 0)) + (sm < 0 ? sm * 5 : 0))} -14,${f1(-50 - sm * 3)} Z` });
    if (P.flash) { const fl = s.flash || 0; P.flash.setAttribute("opacity", fl.toFixed(3)); P.flash.setAttribute("transform", `scale(${(0.6 + 0.6 * fl).toFixed(3)})`); }
  }

  // ============ THE CHIP (recurring hero) ============
  function makeChip(parent) {
    const C = { g: el("g", { stroke: INK, "stroke-linejoin": "round", "stroke-linecap": "round" }, parent) };
    C.shadow = el("ellipse", { cx: 0, cy: 100, rx: 72, ry: 11, fill: "rgba(0,0,0,0.25)", stroke: "none" }, C.g);
    C.halo = el("circle", { cx: 0, cy: 0, r: 190, fill: "url(#chipGlow)", stroke: "none", opacity: 0 }, C.g);
    C.body = el("g", {}, C.g);
    C.legs = [-24, 24].map((x) => { const g = el("g", {}, C.body); el("path", { d: `M${x},56 L${x},88`, fill: "none", "stroke-width": 9 }, g);
      el("path", { d: x < 0 ? `M${x - 2},84 Q${x - 26},84 ${x - 26},96 Q${x - 24},102 ${x + 8},102 Q${x + 12},92 ${x + 6},84 Z` : `M${x + 2},84 Q${x + 26},84 ${x + 26},96 Q${x + 24},102 ${x - 8},102 Q${x - 12},92 ${x - 6},84 Z`, fill: "#FFFDF6", "stroke-width": 4 }, g);
      el("path", { d: x < 0 ? `M${x - 24},97 L${x + 9},97` : `M${x + 24},97 L${x - 9},97`, stroke: "#E0413A", "stroke-width": 3 }, g); return g; });
    C.arms = [-1, 1].map((sx) => { const g = el("g", {}, C.body); C["arm" + sx] = el("path", { d: "", fill: "none", "stroke-width": 8 }, g); C["hand" + sx] = el("circle", { cx: 0, cy: 0, r: 9, fill: "#FFFDF6", "stroke-width": 4 }, g); return g; });
    for (let i = 0; i < 4; i++) {
      for (const sx of [-1, 1]) el("rect", { x: sx < 0 ? -78 : 62, y: -44 + i * 26, width: 16, height: 12, rx: 3, fill: "#F2B632", "stroke-width": 3.5 }, C.body);
      el("rect", { x: -44 + i * 26, y: -78, width: 12, height: 16, rx: 3, fill: "#F2B632", "stroke-width": 3.5 }, C.body);
      el("rect", { x: -44 + i * 26, y: 62, width: 12, height: 10, rx: 3, fill: "#F2B632", "stroke-width": 3.5 }, C.body);
    }
    el("rect", { x: -64, y: -64, width: 128, height: 128, rx: 20, fill: "#2E8B57", "stroke-width": 6 }, C.body);
    el("path", { d: "M36,-62 Q62,-62 62,-36 L62,40 Q62,62 40,62 L20,62 Q50,40 46,-10 Q44,-44 36,-62 Z", fill: "#23704A", stroke: "none" }, C.body);
    el("rect", { x: -42, y: -42, width: 84, height: 84, rx: 12, fill: "#3FA36A", stroke: "none" }, C.body);
    el("path", { d: "M-42,-30 L-42,-42 L-30,-42 M30,42 L42,42 L42,30", fill: "none", stroke: "#8BD9AA", "stroke-width": 4 }, C.body);
    el("path", { d: "M-52,-48 Q-50,-56 -40,-56", fill: "none", stroke: "#A6E8C0", "stroke-width": 5 }, C.body);
    el("circle", { cx: -46, cy: 46, r: 6, fill: "#F2B632", "stroke-width": 3 }, C.body);
    C.cheeks = el("g", {}, C.body);
    el("ellipse", { cx: -34, cy: 16, rx: 9, ry: 5, fill: "#FF9A8A", stroke: "none", opacity: 0.55 }, C.cheeks); el("ellipse", { cx: 34, cy: 16, rx: 9, ry: 5, fill: "#FF9A8A", stroke: "none", opacity: 0.55 }, C.cheeks);
    C.eyes = el("g", {}, C.body);
    for (const sx of [-1, 1]) el("ellipse", { cx: sx * 20, cy: -10, rx: 15, ry: 18, fill: "#fff", "stroke-width": 4 }, C.eyes);
    C.pupils = [-1, 1].map((sx) => { const g = el("g", {}, C.eyes); el("circle", { cx: 0, cy: 0, r: 8, fill: INK, stroke: "none" }, g); el("circle", { cx: 2.6, cy: -3, r: 2.6, fill: "#fff", stroke: "none" }, g); return g; });
    C.lids = [-1, 1].map((sx) => el("path", { d: "", fill: "#3FA36A", stroke: INK, "stroke-width": 3.5 }, C.eyes));
    C.brows = [-1, 1].map(() => el("path", { d: "", fill: "none", "stroke-width": 6 }, C.body));
    C.mouth = el("path", { d: "", fill: "#5a1f24", "stroke-width": 4 }, C.body);
    C.sweat = el("path", { d: "M58,-80 Q48,-62 58,-56 Q68,-62 58,-80 Z", fill: "#8fd3f4", "stroke-width": 3, opacity: 0 }, C.body);
    return C;
  }
  /* s: {x,y,sc,flip,walk,run,wph,hop,rot,squash,lookX,lookY,brow,smile,open,armsUp,wave,glow,sweat,blink,a,seed} */
  function poseChip(C, s, t) {
    const a = s.a === undefined ? 1 : s.a; C.g.setAttribute("opacity", a.toFixed(3)); C.g.setAttribute("visibility", a < 0.003 ? "hidden" : "visible"); if (a < 0.003) return;
    const run = !!s.run, walking = !!s.walk || run;
    const ph = s.wph !== undefined ? s.wph : t * (run ? 18 : 12) + (s.seed || 0);
    const bob = walking ? -Math.abs(Math.sin(ph)) * (run ? 16 : 9) : Math.sin(t * 2.6 + (s.seed || 0)) * 2.2;
    const sq = s.squash || 0;
    C.g.setAttribute("transform", `translate(${f1(s.x)},${f1(s.y)}) scale(${f1((s.flip ? -1 : 1) * s.sc * 1000) / 1000},${s.sc})`);
    C.body.setAttribute("transform", `translate(0,${f1(bob - (s.hop || 0) + sq * 12)}) rotate(${f1((s.rot || 0) + (run ? 8 : 0))},0,90) scale(${(1 + sq * 0.12).toFixed(3)},${(1 - sq * 0.12).toFixed(3)})`);
    C.shadow.setAttribute("rx", f1(72 * (1 - clamp((s.hop || 0) / 260, 0, 0.6))));
    const lg = walking ? Math.sin(ph) * (run ? 34 : 24) : 0;
    C.legs[0].setAttribute("transform", `rotate(${f1(lg)},-24,56)`); C.legs[1].setAttribute("transform", `rotate(${f1(-lg)},24,56)`);
    [-1, 1].forEach((sx, i) => {
      const up = (s.armsUp || 0) + (i === 1 ? (s.wave ? 0.9 + 0.25 * Math.sin(t * 12) : 0) : 0);
      const sw = walking ? Math.sin(ph + (i ? 0 : Math.PI)) * (run ? 0.6 : 0.3) : 0;
      const ex = sx * (86 - up * 6), ey = 48 - up * 108 + sw * 30;
      set(C["arm" + sx], { d: `M${sx * 64},16 Q${f1(sx * (82 + up * 8))},${f1(28 - up * 52)} ${f1(ex)},${f1(ey)}` });
      set(C["hand" + sx], { cx: f1(ex), cy: f1(ey) });
    });
    const blink = s.blink !== undefined ? s.blink : (((t + (s.seed || 0)) % 2.9) < 0.12 ? 1 : 0);
    const lx = s.lookX || 0, ly = s.lookY || 0;
    C.pupils.forEach((p, i) => p.setAttribute("transform", `translate(${f1((i ? 20 : -20) + lx * 6)},${f1(-8 + ly * 7)})`));
    const sh = Math.max(blink, s.squint || 0);
    C.lids.forEach((l, i) => { const cx = i ? 20 : -20; set(l, { d: sh > 0.02 ? `M${cx - 16},-28 L${cx + 16},-28 L${cx + 16},${f1(-28 + 34 * sh)} Q${cx},${f1(-24 + 34 * sh)} ${cx - 16},${f1(-28 + 34 * sh)} Z` : "" }); });
    const br = s.brow || 0;
    C.brows.forEach((b, i) => { const sx = i ? 1 : -1; set(b, { d: `M${sx * 8},${f1(-36 + (br < 0 ? 9 * br : -4 * br))} Q${sx * 20},${f1(-42 - Math.abs(br) * 3)} ${sx * 33},${f1(-37 - (br < 0 ? 3 * br : 6 * br))}` }); });
    const sm = s.smile === undefined ? 0.3 : s.smile, op = s.open || 0;
    set(C.mouth, { d: `M-14,${f1(26 - sm * 3)} Q0,${f1(30 + sm * 9 + op * 18)} 14,${f1(26 - sm * 3)} Q0,${f1(26 + (op > 0.05 ? -2 : 3 * Math.max(sm, 0)) + (sm < 0 ? sm * 7 : 0))} -14,${f1(26 - sm * 3)} Z` });
    C.halo.setAttribute("opacity", (s.glow || 0).toFixed(3));
    C.sweat.setAttribute("opacity", (s.sweat || 0).toFixed(2));
  }

  // ============ PROPS ============
  function phone(parent, big) {
    const g = el("g", { stroke: INK, "stroke-linejoin": "round" }, parent);
    el("rect", { x: -88, y: -156, width: 176, height: 312, rx: 28, fill: "#24252D", "stroke-width": 6 }, g);
    el("rect", { x: -74, y: -138, width: 148, height: 276, rx: 16, fill: "#EEF1F6", stroke: "none" }, g);
    el("rect", { x: -64, y: -96, width: 128, height: 128, rx: 14, fill: "#fff", "stroke-width": 4 }, g);
    el("path", { d: "M-64,-82 Q-64,-96 -50,-96 L50,-96 Q64,-96 64,-82 L64,-64 L-64,-64 Z", fill: "#E0413A", "stroke-width": 4 }, g);
    txt(g, 0, -73, "BREAKING", 17, { fill: "#fff", ls: 1.5, f: "Oswald, sans-serif", w: 700 });
    txt(g, 0, -18, big || "AFFAIR", 33, { f: "Oswald, sans-serif", w: 700 });
    el("path", { d: "M-46,6 L46,6 M-46,20 L22,20", stroke: "#B9BCC6", "stroke-width": 6, "stroke-linecap": "round" }, g);
    return g;
  }
  function crate(parent, w, h, label) {
    const g = el("g", { stroke: INK, "stroke-linejoin": "round" }, parent);
    el("rect", { x: -w / 2, y: -h, width: w, height: h, rx: 6, fill: "#C9915A", "stroke-width": 5 }, g);
    el("path", { d: `M${-w / 2 + 8},${-h + 20} L${w / 2 - 8},${-h + 20} M${-w / 2 + 8},-18 L${w / 2 - 8},-18`, stroke: "#A8743F", "stroke-width": 5 }, g);
    el("path", { d: `M${w / 2 - 10},${-h + 6} L${w / 2 - 10},-6`, stroke: "#E2B07A", "stroke-width": 4 }, g);
    el("rect", { x: -w * 0.22, y: -h * 0.66, width: w * 0.44, height: h * 0.32, rx: 4, fill: "#2E8B57", "stroke-width": 3.5 }, g);
    if (label) txt(g, 0, -h * 0.66 + h * 0.32 * 0.72, label, h * 0.18, { fill: "#fff", f: "Oswald, sans-serif", w: 700 });
    return g;
  }
  function usFlag(p, x, y, w) { const g = el("g", { transform: `translate(${x},${y})` }, p); const h = w * 0.6;
    el("rect", { x: 0, y: 0, width: w, height: h, fill: "#fff" }, g); for (let i = 0; i < 7; i += 2) el("rect", { x: 0, y: (i * h) / 7, width: w, height: h / 7, fill: "#C8323A" }, g);
    el("rect", { x: 0, y: 0, width: w * 0.42, height: h * 0.54, fill: "#2F3F7A" }, g);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) el("circle", { cx: w * 0.06 + c * w * 0.1, cy: h * 0.1 + r * h * 0.16, r: w * 0.014, fill: "#fff" }, g);
    el("rect", { x: 0, y: 0, width: w, height: h, fill: "none", stroke: INK, "stroke-width": 4 }, g); return g; }
  function cnFlag(p, x, y, w) { const g = el("g", { transform: `translate(${x},${y})` }, p); const h = w * 0.66;
    el("rect", { x: 0, y: 0, width: w, height: h, fill: "#DE2910", stroke: INK, "stroke-width": 4 }, g); el("path", { d: star(w * 0.2, h * 0.3, w * 0.12), fill: "#FFDE00" }, g);
    for (const [sx, sy] of [[0.36, 0.12], [0.42, 0.24], [0.42, 0.4], [0.36, 0.52]]) el("path", { d: star(w * sx, h * sy, w * 0.04), fill: "#FFDE00" }, g); return g; }
  function sgFlag(p, x, y, w) { const g = el("g", { transform: `translate(${x},${y})` }, p); const h = w * 0.66;
    el("rect", { x: 0, y: 0, width: w, height: h, fill: "#fff" }, g); el("rect", { x: 0, y: 0, width: w, height: h / 2, fill: "#EF3340" }, g);
    el("circle", { cx: w * 0.2, cy: h * 0.25, r: h * 0.17, fill: "#fff" }, g); el("circle", { cx: w * 0.25, cy: h * 0.25, r: h * 0.17, fill: "#EF3340" }, g);
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; el("path", { d: star(w * 0.31 + Math.cos(a) * h * 0.08, h * 0.25 + Math.sin(a) * h * 0.08, h * 0.03), fill: "#fff" }, g); }
    el("rect", { x: 0, y: 0, width: w, height: h, fill: "none", stroke: INK, "stroke-width": 4 }, g); return g; }
  function flagWave(g, t, amp) { g.setAttribute("transform", g.getAttribute("data-base") + ` skewY(${f1(Math.sin(t * 3) * (amp || 3))})`); }
  function lamp(parent, x, y, h, on) { const g = el("g", { stroke: INK, "stroke-linejoin": "round" }, parent);
    el("path", { d: `M${x},${y} L${x},${y - h} Q${x},${y - h - 30} ${x + 40},${y - h - 30}`, fill: "none", "stroke-width": 9 }, g);
    el("path", { d: `M${x + 30},${y - h - 36} L${x + 70},${y - h - 36} L${x + 62},${y - h - 20} L${x + 38},${y - h - 20} Z`, fill: "#3A3F5C", "stroke-width": 5 }, g);
    if (on) el("path", { d: `M${x + 38},${y - h - 18} L${x + 62},${y - h - 18} L${x + 160},${y} L${x - 60},${y} Z`, fill: "url(#lampCone)", stroke: "none" }, g);
    el("rect", { x: x - 14, y: y - 10, width: 28, height: 12, rx: 3, fill: "#3A3F5C", "stroke-width": 4 }, g); return g; }
  function tree(parent, x, y, s, col) { const g = el("g", { stroke: INK, "stroke-linejoin": "round", transform: `translate(${x},${y}) scale(${s})` }, parent);
    el("path", { d: "M-10,0 L-8,-90 L8,-90 L10,0 Z", fill: "#5B4636", "stroke-width": 5 }, g);
    el("path", { d: "M0,-230 Q60,-226 70,-170 Q100,-150 80,-110 Q70,-76 20,-82 Q0,-70 -24,-82 Q-74,-76 -82,-118 Q-100,-152 -66,-172 Q-56,-226 0,-230 Z", fill: col || "#2F5A45", "stroke-width": 5 }, g);
    el("path", { d: "M20,-200 Q56,-190 60,-160", fill: "none", stroke: "rgba(255,255,255,0.18)", "stroke-width": 6 }, g); return g; }

  window.RIG = { NS, INK, el, set, S, txt, star, hash, f1, clamp, lerp, makeJensen, poseJensen, makePerson, posePerson, makeChip, poseChip, phone, crate, usFlag, cnFlag, sgFlag, lamp, tree };
})();
