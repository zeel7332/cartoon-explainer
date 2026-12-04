# script.md format (parsed by `kit/tools/script_check.py`)

Write exactly this structure. Sections may contain extra prose, but the marked fields must follow these shapes.

````markdown
---
title: The Chips Were the Story
status: DRAFT v1            # DRAFT v0 (shape, hooks, spine) → DRAFT v1, v2… → FINAL
shape: follow-the-object    # one of the 12 in shapes.md; not the same as the last two films in STORY-LOG.md
language: en-US             # en-US | en-GB | hi-IN | hinglish
aspect: 16:9                # 16:9 | 9:16
target_seconds: 45
voice: elevenlabs:nPczCjzI2devNBz1zQrb   # provider:voice_id  (elevenlabs | sarvam | file:<path>)
voice_speed: 1.12
music: tense investigative documentary pulse, dark synth, ticking, 90 bpm, no vocals
---

## Question
Why did Nvidia's CEO really fall?

## Hooks
1. (chosen) November 2026. Jensen Huang quits Nvidia… Every headline says: an affair.
2. …
3. …

## Spine
Jensen quits and everyone blames an affair. **But** the bigger question is where Nvidia's chips were going. **So** we follow one chip: the US bans it from China… **but** sales keep climbing… Ending: the affair was the headline; the chips were the story.

## Device
A small green chip character with legs. It tumbles out of Jensen's box and we follow it everywhere.

## Cast
- jensen | real | Jensen Huang | grey swept-back hair, rectangular glasses, black leather jacket, jeans
- chip | hero | The chip | green square chip, gold pins, big eyes, sneakers
- reporter | extra | Reporters | mixed, cameras and mics
- official | extra | US export official | suit, tie, glasses

## Scenes
- S1 | night-exterior | Nvidia HQ at night; Jensen walks out with a box; reporters swarm | out: whip
- S2 | border-road | Road from USA to China; red shutter slams on the chip | out: dip
- S3 | keynote-stage | Jensen on stage, gauge 95% → 0%, then revenue climbs | out: zoom-through
- S4 | flap-board | Split-flap board: #2 flips to SINGAPORE; size card | out: whip
- S5 | dusk-skyline | Singapore dusk, truck, chips march into the Megaspeed tower | out: window-zoom
- S6 | office-corridor | Frosted door, name card, red thread to the TV headline | out: cut
- S7 | map-room | Investigators trace Singapore → ? → China | out: dip
- S8 | night-exterior | Empty HQ steps; the chip in a spotlight | out: end

## Lines

### L01 | S1
VO: November 2026. Jensen Huang quits Nvidia, the company he {started} thirty-three years ago, in a Denny's.
BEAT: hook
CUE started: sepia memory card rises from the box, 1993 diner booth
SHOW: NOVEMBER 2026 (type-on, top-left) · SANTA CLARA, CALIFORNIA
SFX: night ambience (bed) · door slide at start
SOURCE: Bloomberg; Boston Globe (12 Nov 2026)

### L02 | S1
VO: Every {headline} says the same thing: an affair.
BEAT: promise
CUE headline: reporters run in, flashes pop, BREAKING chyron slides up; Jensen sweats, drops the box
SFX: camera clicks on flashes · phone buzz · box thud
SOURCE: same

### L04 | S2
VO: In 2022, America {banned} Nvidia's best AI chips from China.
BEAT: turn
CUE banned: official pulls lever → red shutter slams → BANNED stamp → chip bonks and bounces back
SHOW: 2022 · "US bans top AI chips to China"
SFX: shutter slam · stamp · boing
SOURCE: US Commerce Dept export controls, Oct 2022

## Loops
| question planted | line | answered in |
|---|---|---|
| Why did he really fall? | L01 | L11 |

## Phone test
Each row is about 30 seconds of the film. For each one: whether the scroller, the skeptic and the fourteen-year-old would stay, then the fix.

| chunk | scroller | skeptic | 14-year-old | fix |
|---|---|---|---|---|
| 0:00–0:30 … | stays: … | reaching: … | stays | … |

## Facts
| claim | source | date |
|---|---|---|
| Jensen Huang resigned as Nvidia CEO | Bloomberg, Boston Globe | 12 Nov 2026 |

## Changes
- v1: first full draft.
````

## Field rules
- **BEAT:** one or more of hook · promise · question · clue · reveal · turn · stakes · payoff · joke · callback · context · breather · reflection (comma-separated). The checker turns these into the retention map.
- **shape:** see `shapes.md`.
- **Line header:** `### L<nn> | S<n>`. Ids are unique and in order; every line names a scene from `## Scenes`.
- **VO:** exactly what the voice says. `{word}` marks a cue word: one word, which must appear once in that line. Several cues per line are fine.
- **CUE <word>:** one per braced word: what happens on screen exactly when that word is spoken.
- **SHOW:** on-screen text (digits allowed); `·` separates items.
- **SFX:** sounds with their cause; `· at <word>` ties one to a cue word.
- **SOURCE:** required for any line with a factual claim; `same` repeats the previous line's source.
- **Scenes:** `- S<n> | <set-id or new: description> | <what happens> | out: <whip|dip|cut|zoom-through|window-zoom|match|end>`.
- **Cast:** `- id | real|hero|extra | display name | look markers`. Real people get 3–4 markers (hair, glasses, signature clothing, colours).
