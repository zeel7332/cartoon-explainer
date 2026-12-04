# Drawing and animation API

Everything is a pure function of time `t` (seconds). Each scene file defines `{build(root), render(t, vis)}`.

## Cues (`assets/lib/cues.js`)
- `CUE("banned")` gives the time of the first marked cue word "banned"; `CUE("L04:banned")` the one in line L04. `CUE("x", 12.3)` takes a fallback.
- `LINE("L05")` → `{start, end, scene}`. `SCENE("S2")` → `{start, end, set, out}`. `window.CUES.words` lists every word as `[word, start, end, line]`.

## Timing and easing (`window.FX`)
- `prog(t, a, b, ease)` gives 0→1 between a and b. `win(t, a, b, fadeIn, fadeOut)` gives a visibility window. `key(t, [[t0, v0], [t1, v1, ease], …])` gives keyframes.
- `sprg(t, start, dur, damping, omega)` is a damped spring (0.35 bouncy, 0.75 premium).
- `E.io`, `E.io3`, `E.out3`, `E.out4`, `E.expo`, `E.in2`, `E.in3`, `E.back` and `E.lin` are the easings; `lerp`, `clamp`.
- `cam(group, {cx, cy, z, sx, sy, rot}, parallax)` keeps world point (cx, cy) at screen centre with zoom z. Call it once per layer with parallax 0.12–1.3.
- `shake(t, t0, dur, amp, freq)` gives a decaying shake (add it to `sx`/`sy`). `whip(group, px)` applies horizontal blur (the template does whips automatically).

## Drawing (`window.RIG`)
- `el(tag, attrs, parent)`, `set(el, attrs)`, `txt(parent, x, y, text, size, {fill, w, a, f, ls})` (text is never outlined), `S(fill, strokeWidth)`, `star(cx, cy, r)`, `hash(n)` (deterministic noise).
- Props: `phone(parent, headline)`, `crate(parent, w, h, label)`, `usFlag/cnFlag/sgFlag(parent, x, y, w)`, `lamp(parent, x, groundY, h, on)`, `tree(parent, x, y, scale, colour)`.

### The rigged CEO: `makeJensen(parent)` / `poseJensen(J, s, t)`
A front-facing rig with ground at y = 0 and a height of about 548 at scale 1. To make another real person, copy the function in `rig.js`, rename it, and change the hair, colours and clothes paths (the markers).

`s` keys:

| key | what it does |
|---|---|
| `x`, `y`, `sc`, `a` | position, scale, opacity |
| `walk`, `wph` | walk on, walk phase |
| `armL` / `armR: {u, f, fs, h}` | upper arm out (+) or in (−); forearm out or in; forearm foreshortening 0–1 (for holding things in front); hand angle |
| `turn` | −1..1, head turns |
| `tilt`, `nod`, `headDrop` | head moves |
| `look: [x, y]` | where the eyes point |
| `brow` | −1 worried .. +1 raised |
| `smile` | −1..1 |
| `open` | 0..1, mouth |
| `blink`, `squint` | eyelids |
| `sweat` | 0..1 |
| `lean` | body lean |
| `squash` | take reaction |

`J.box` is a prop layer between the torso and the arms (for held objects).

### Generic people: `makePerson(parent, o)` / `posePerson(P, s, t)`
- `o`: `skin, hair (short|side|bun|long|curly|bald|none), hairCol, top, jacket, tie, pants, shoes, glasses, beard, cap, capCol, lanyard, label, labelBg, prop (camera|mic|notepad|phone), micText, micCol`.
- `s`: `x, y, sc, flip, walk, run, armF, armB, keepProp, look, brow, smile, open, talk (0..1 mouth flap), flash (camera), nod, lean, hop, a, seed`.
- Text on a flipped person stays readable.

### The hero chip: `makeChip(parent)` / `poseChip(C, s, t)`
- `s`: `x, y, sc, flip, walk, run, hop, rot, squash, lookX, lookY, brow, smile, open, armsUp, wave, glow, sweat, blink, a, seed`.
- Feet are at y + 102·sc. For a different hero device, write `makeX` and `poseX` in the same pattern.

## Shared SVG defs (made by `FX.defs`)
- Gradients: `flashGlow`, `chipGlow`, `warmGlow`, `greenGlow`, `moonGlow`, `nightSky`, `duskSky`, `daySky`, `stageGlow`, `roomGlow`, `lampCone`, `spotCone`, `doorLight`, `water`, `screenGlass`, `sepia`.
- Filters: `boil`, `whip`, `soft`, `frost`, `glowF`.
- Patterns: `paperGrid`, `carpet`.
