# The look (mandatory for every film)

**Medium:** flat vector caricature with thick ink outlines and one shading side, drawn in code (SVG) and animated like a 2D cut-out puppet. A hand-drawn feel comes from line boil (the `boil` filter, reseeded 12×/s) on every character group, a 7% paper grain and a soft vignette. Both are already in the film template.

## Numbers
- **Ink:** `#2A2630`. Set outlines 6 px, characters 4 px at scale 1, text never outlined.
- **Night palette:** sky radial `#2E3760 → #0E1226`, buildings `#242B47`, warm light `#FFD98A`.
- **Day palette:** paper `#F4EFE6`, sand `#E6DCC8`, sky radial `#FFF4D8 → #8EC5DA`.
- **Accents:** red `#E0413A` (bans, breaking news, investigations), yellow `#FFD04D` (tags, the highlighted word), green `#2E8B57` / `#45B072` (the chip, positive numbers). Brand colours only for that brand's own sign or chart.
- **Type:** Oswald 600–700 for news, dates and boards; Outfit 700–800 for labels and end lines; Caveat 700 for hand notes. Reading text is at least 28 px; titles are 4–9% of frame height.
- **Camera:** every scene has at least three layers with parallax (far 0.12–0.45, main 1, foreground 1.2–1.3). Slow push or drift inside a scene; a punch-in with a small shake on impacts.
- **Motion:** arrivals on long ease-outs (`E.out3`, `E.expo`), pops on `E.back` or `sprg`, camera on `E.io`; exits about 40% shorter than entrances. Characters: anticipation → action → overshoot → settle; never move both arms or a crowd in unison; eyes look at what matters.
- **Transitions:** use 3–5 kinds in a film, each with a cause (the object runs off → whip; a zoom through a chart peak; a lit window grows → next room; dips between worlds). Set them with `out:` in the script's scene list.

## Characters
- **Real people:** template body plus 3–4 markers (hair shape and colour, glasses, signature clothes, colours). A big head, slim body, a friendly face. Never a photo, never mocking features.
- **Generic people:** `RIG.makePerson` with varied skin, hair, clothes and a prop (camera, mic, notepad, phone, badge label).
- **The device:** the film's recurring hero (like the chip) appears in most scenes and carries the transitions.

## Banned
Inter or Space Grotesk; titles that float, pulse or keep sliding after they land; every scene fading in the same way; the same whoosh on every cut; burned-in full captions on 16:9 long-form (keyword text only); copying a reference channel's devices, characters or layouts; logos redrawn from memory (company names in plain type only); talking over empty frames.

## Facts on screen
Every number or claim shown has its source in the bottom-right note (automatic from `SOURCE:`). Allegations stay labelled as allegations; show the denial and "no charges" when the script has them.
