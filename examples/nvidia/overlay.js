/* Film-specific HTML overlays: date type-on, news chyron, end lines. Timed from word cues. */
window.OVERLAY = (function () {
  const O = {}; const X = window.FX; const { prog, win, E, clamp } = X;
  const css = (e, s) => { e.style.cssText = s; return e; };
  O.build = function (root) {
    const mk = (html, s) => { const d = document.createElement("div"); d.innerHTML = html; css(d, "position:absolute;opacity:0;white-space:nowrap;" + s); root.appendChild(d); return d; };
    O.date = mk('<span></span><span style="display:inline-block;width:6px;height:56px;background:#FFD04D;margin-left:8px;vertical-align:-6px"></span><small style="display:block;font-family:Outfit,sans-serif;font-weight:700;font-size:28px;letter-spacing:3px;color:#C9CEE6;margin-top:4px">SANTA CLARA, CALIFORNIA</small>',
      "left:96px;top:84px;font-family:Oswald,sans-serif;font-weight:600;font-size:64px;letter-spacing:6px;color:#F4EFE6;text-shadow:0 4px 18px rgba(0,0,0,.6)");
    O.chy = mk('<div style="position:absolute;left:96px;top:0;height:92px;padding:0 30px;background:#E0413A;color:#fff;font-family:Oswald,sans-serif;font-weight:700;font-size:50px;line-height:92px;letter-spacing:3px;border:5px solid #2A2630;border-radius:10px 0 0 10px">BREAKING</div>' +
      '<div class="bar" style="position:absolute;left:392px;top:0;height:92px;width:1240px;background:#FFFDF6;color:#2A2630;font-family:Oswald,sans-serif;font-weight:700;font-size:52px;line-height:92px;padding-left:30px;border:5px solid #2A2630;border-left:none;border-radius:0 10px 10px 0;overflow:hidden;transform-origin:0 50%">NVIDIA CEO JENSEN HUANG RESIGNS AMID AFFAIR REPORTS</div>' +
      '<div style="position:absolute;left:96px;top:98px;height:50px;width:1534px;background:#1E2238;border:4px solid #2A2630;border-radius:8px;overflow:hidden"><span class="tick" style="position:absolute;left:0;top:0;font-family:Oswald,sans-serif;font-weight:500;font-size:30px;line-height:44px;color:#E9E4D8">NVIDIA SHARES SLIDE IN PREMARKET • BOARD NAMES INTERIM CEO • FBI LOOKING INTO SECURITY CONCERNS • NVIDIA: "NO REASON TO BELIEVE" SECRETS WERE COMPROMISED • NVIDIA SHARES SLIDE IN PREMARKET •</span></div>',
      "left:0;top:836px;width:1920px;height:170px");
    const endS = "left:0;width:1920px;text-align:center;font-family:Outfit,sans-serif;font-weight:800;color:#F4EFE6;text-shadow:0 6px 26px rgba(0,0,0,.75);";
    O.end1 = mk("The affair was the headline.", endS + "top:92px;font-size:64px;color:#C9CEE6");
    O.end2 = mk('The <b style="color:#FFD04D">chips</b> are the story.', endS + "top:172px;font-size:92px");
  };
  O.render = function (t) {
    const D = "NOVEMBER 2026", n = Math.round(clamp((t - 0.35) / 0.06, 0, D.length));
    O.date.firstChild.textContent = D.slice(0, n); O.date.style.opacity = win(t, 0.3, 3.4, 0.05, 0.25).toFixed(3);
    const h = CUE("headline", 7.15) - 0.3, out = SCENE("S2").start - 2.0;
    const cy = prog(t, h, h + 0.4, E.expo), co = 1 - prog(t, out, out + 0.2, E.in2);
    O.chy.style.opacity = t > h && t < out + 0.2 ? 1 : 0; O.chy.style.transform = `translateY(${((1 - cy) * 240 + (1 - co) * 260).toFixed(1)}px)`;
    O.chy.querySelector(".bar").style.transform = `scaleX(${prog(t, h + 0.15, h + 0.5, E.out4).toFixed(3)})`;
    O.chy.querySelector(".tick").style.transform = `translateX(${(-(t - h) * 170).toFixed(1)}px)`;
    const l = LINE("L11").start, c = CUE("chips", 45.5);
    const e1 = prog(t, l + 0.2, l + 0.55, E.out3), e2 = prog(t, c, c + 0.35, E.out3);
    O.end1.style.opacity = e1.toFixed(3); O.end1.style.filter = `blur(${((1 - e1) * 8).toFixed(1)}px)`;
    O.end2.style.opacity = e2.toFixed(3); O.end2.style.filter = `blur(${((1 - e2) * 8).toFixed(1)}px)`;
  };
  return O;
})();
