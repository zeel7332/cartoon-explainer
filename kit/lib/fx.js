/* Shared timing, easing, camera and SVG defs for the film. Exposes window.FX. */
(function () {
  const R = window.RIG;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, q) => a + (b - a) * q;
  const E = {
    lin: (q) => q,
    io: (q) => (q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2),
    io3: (q) => (q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2),
    out3: (q) => 1 - Math.pow(1 - q, 3),
    out4: (q) => 1 - Math.pow(1 - q, 4),
    expo: (q) => (q >= 1 ? 1 : 1 - Math.pow(2, -10 * q)),
    in3: (q) => q * q * q,
    in2: (q) => q * q,
    back: (q) => { const c = 1.7; return 1 + (c + 1) * Math.pow(q - 1, 3) + c * Math.pow(q - 1, 2); },
    // closed-form damped spring, 0..1 (zeta ~0.45 playful, 0.75 premium)
    spring: (q, z = 0.5, w = 13) => { if (q <= 0) return 0; if (q >= 1.6) return 1; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * q) * (Math.cos(wd * q) + ((z * w) / wd) * Math.sin(wd * q)); },
  };
  const prog = (t, a, b, e) => (e || E.lin)(clamp((t - a) / (b - a), 0, 1));
  const sprg = (t, a, dur, z, w) => E.spring(clamp((t - a) / (dur || 1), 0, 2) * (dur || 1), z, w);
  const win = (t, a, b, fi = 0.2, fo = 0.2) => Math.min(clamp((t - a) / fi, 0, 1), clamp((b - t) / fo, 0, 1));
  // keyframed value: keys = [[t, v, ease], ...] (ease applies to the segment ending at that key)
  function key(t, keys) {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) { const [t1, v1, e] = keys[i]; const [t0, v0] = keys[i - 1]; if (t <= t1) return lerp(v0, v1, (e || E.io)((t - t0) / (t1 - t0 || 1))); }
    return keys[keys.length - 1][1];
  }
  // camera: world point (cx,cy) at screen centre, zoom z; parallax factor k (1 = main plane)
  function cam(g, c, k = 1, extra = "") {
    const z = 1 + (c.z - 1) * k, cx = 960 + (c.cx - 960) * k, cy = 540 + (c.cy - 540) * k;
    g.setAttribute("transform", `translate(${(960 + (c.sx || 0)).toFixed(1)},${(540 + (c.sy || 0)).toFixed(1)}) rotate(${((c.rot || 0) * k).toFixed(2)}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)},${(-cy).toFixed(1)})${extra}`);
  }
  const shake = (t, t0, dur, amp, f = 55) => (t > t0 && t < t0 + dur ? Math.sin((t - t0) * f) * amp * (1 - (t - t0) / dur) : 0);

  function defs(svg) {
    const d = R.el("defs", {}, svg);
    d.innerHTML = `
      <radialGradient id="flashGlow"><stop offset="0" stop-color="#fff" stop-opacity="0.95"/><stop offset="0.35" stop-color="#fff" stop-opacity="0.5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <radialGradient id="chipGlow"><stop offset="0" stop-color="#FFE7A0" stop-opacity="0.9"/><stop offset="1" stop-color="#FFE7A0" stop-opacity="0"/></radialGradient>
      <radialGradient id="warmGlow"><stop offset="0" stop-color="#FFD98A" stop-opacity="0.75"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
      <radialGradient id="greenGlow"><stop offset="0" stop-color="#9BE04A" stop-opacity="0.55"/><stop offset="1" stop-color="#76B900" stop-opacity="0"/></radialGradient>
      <radialGradient id="moonGlow"><stop offset="0" stop-color="#F6F1DC" stop-opacity="0.5"/><stop offset="1" stop-color="#F6F1DC" stop-opacity="0"/></radialGradient>
      <radialGradient id="nightSky" cx="50%" cy="85%" r="95%"><stop offset="0" stop-color="#2E3760"/><stop offset="0.55" stop-color="#1A2140"/><stop offset="1" stop-color="#0E1226"/></radialGradient>
      <radialGradient id="duskSky" cx="50%" cy="100%" r="110%"><stop offset="0" stop-color="#FFB36B"/><stop offset="0.28" stop-color="#F0786A"/><stop offset="0.6" stop-color="#7A4E86"/><stop offset="1" stop-color="#2C2A55"/></radialGradient>
      <radialGradient id="daySky" cx="50%" cy="100%" r="120%"><stop offset="0" stop-color="#FFF4D8"/><stop offset="0.5" stop-color="#CDE7EE"/><stop offset="1" stop-color="#8EC5DA"/></radialGradient>
      <radialGradient id="stageGlow" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#2B2F52"/><stop offset="1" stop-color="#0B0C17"/></radialGradient>
      <radialGradient id="roomGlow" cx="50%" cy="55%" r="75%"><stop offset="0" stop-color="#3A3348"/><stop offset="1" stop-color="#110F18"/></radialGradient>
      <linearGradient id="lampCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></linearGradient>
      <linearGradient id="spotCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DA" stop-opacity="0.5"/><stop offset="1" stop-color="#FFF6DA" stop-opacity="0.04"/></linearGradient>
      <linearGradient id="doorLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3A0" stop-opacity="0.6"/><stop offset="1" stop-color="#FFE3A0" stop-opacity="0"/></linearGradient>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E58A78"/><stop offset="1" stop-color="#3B3263"/></linearGradient>
      <linearGradient id="screenGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.10"/><stop offset="0.5" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#ffffff" stop-opacity="0.05"/></linearGradient>
      <radialGradient id="sepia" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#F6E3BE"/><stop offset="1" stop-color="#C9A574"/></radialGradient>
      <filter id="boil" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence id="boilT" type="fractalNoise" baseFrequency="0.024" numOctaves="2" seed="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G"/></filter>
      <filter id="whip" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur id="whipB" stdDeviation="0 0"/></filter>
      <filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="softB" stdDeviation="0"/></filter>
      <filter id="frost" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9"/></filter>
      <filter id="glowF" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <pattern id="paperGrid" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64,0 L0,0 0,64" fill="none" stroke="#E2D9C8" stroke-width="2"/></pattern>
      <pattern id="carpet" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#3B3550"/><circle cx="10" cy="10" r="3" fill="#433C5A"/><circle cx="30" cy="30" r="3" fill="#433C5A"/></pattern>`;
    return d;
  }
  // 12 fps line boil: all characters share one turbulence, reseeded 12x a second
  function boil(t) { const n = document.getElementById("boilT"); if (n) n.setAttribute("seed", String(1 + (Math.floor(t * 12) % 97))); }
  function whip(g, amt) { const b = document.getElementById("whipB"); if (amt > 0.4) { b.setAttribute("stdDeviation", `${amt.toFixed(1)} 0`); g.setAttribute("filter", "url(#whip)"); } else g.removeAttribute("filter"); }

  window.FX = { clamp, lerp, E, prog, sprg, win, key, cam, shake, defs, boil, whip };
})();
