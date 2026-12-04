/* New set template. film.py copies this for any scene whose set is "new: …".
   Rules: draw everything in code with RIG helpers; ground is y=0 for characters; one camera per layer (parallax);
   every timed event comes from CUE("word") / SCENE(id), never typed seconds; characters live in a group with filter url(#boil). */
window.SETS = window.SETS || {};
window.SETS["_blank"] = function () {
  const R = window.RIG, X = window.FX;
  const { el, txt } = R; const { prog, key, E, cam, lerp } = X;
  const INK = R.INK;
  const S = {};
  S.build = function (root) {
    S.g = el("g", {}, root);
    S.L0 = el("g", {}, S.g); S.L2 = el("g", {}, S.g); S.UI = el("g", {}, root);   // far layer, main layer, screen-space labels
    el("rect", { x: -900, y: -700, width: 3720, height: 2600, fill: "#F4EFE6" }, S.L0);
    el("rect", { x: -900, y: 860, width: 3720, height: 900, fill: "#E6DCC8", stroke: INK, "stroke-width": 6 }, S.L2);
    S.chars = el("g", { filter: "url(#boil)" }, S.L2);
    S.hero = R.makeChip(S.chars);
    S.label = el("g", { opacity: 0 }, S.UI);
    el("rect", { x: 80, y: 70, width: 520, height: 84, rx: 14, fill: "#FFFDF6", stroke: INK, "stroke-width": 6 }, S.label);
    txt(S.label, 340, 126, "REPLACE ME", 40, { f: "Oswald, sans-serif", w: 700 });
  };
  S.render = function (t, vis) {
    if (!vis) return;
    const sc = S.scene || { start: 0, end: 5 };
    const c = { cx: 960, cy: 560, z: key(t, [[sc.start, 1.0], [sc.end, 1.06, E.io]]) };
    cam(S.L0, c, 0.3); cam(S.L2, c, 1);
    R.poseChip(S.hero, { x: 960, y: 860 - 102 * 0.8, sc: 0.8, lookX: 0, smile: 0.5 }, t);
    const q = prog(t, sc.start + 0.3, sc.start + 0.6, E.back);
    S.label.setAttribute("opacity", Math.min(1, q * 3).toFixed(3));
  };
  return S;
};
