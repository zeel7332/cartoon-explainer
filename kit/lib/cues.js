/* Word-cue helpers. assets/cues.js (made by word_cues.py) defines window.CUES; scenes ask for times by word.
   CUE("banned")        first cue word "banned" in the film      → seconds
   CUE("L04:banned")    cue word "banned" inside line L04         → seconds
   CUE("banned", 13.4)  with a fallback used when the cue is missing
   LINE("L04")          → {start, end, scene}
   SCENE("S2")          → {start, end, set, out}                                                         */
(function () {
  const data = () => window.CUES || { cues: {}, lines: {}, scenes: {}, duration: 0 };
  const key = (k) => { const p = String(k).split(":"); return p.length > 1 ? p[0].toUpperCase() + ":" + p[1].toLowerCase().replace(/[^a-z0-9]/g, "") : p[0].toLowerCase().replace(/[^a-z0-9]/g, ""); };
  window.CUE = function (k, fallback) {
    const c = data().cues, n = key(k);
    if (n in c) return c[n];
    if (fallback !== undefined) return fallback;
    console.warn("[cues] missing cue", k); return 0;
  };
  window.LINE = (id, fb) => data().lines[id] || fb || { start: 0, end: 0 };
  window.SCENE = (id, fb) => data().scenes[id] || (fb ? { start: fb[0], end: fb[1] } : { start: 0, end: 0 });
  window.SETS = window.SETS || {}; window.SCENES = window.SCENES || {};
})();
