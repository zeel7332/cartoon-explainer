# Retention: where viewers leave, and how to stop it

A viewer reaches for their phone the moment the next ten seconds feel predictable, irrelevant or confusing. Write so that never happens: every line either **raises a question, answers one, raises the stakes, turns something, or makes the viewer feel something** (laugh, wince, gasp). A line that does none of these is a pause button.

## The drop points (and the fix for each)
| when | why they leave | fix |
|---|---|---|
| 0–5 s | Nothing is happening yet: a logo, a greeting, "in this video" | Frame 0 already shows the story; the first sentence carries the paradox or the stakes |
| 5–30 s | The hook doesn't match the title or thumbnail promise, or the promise is vague | Deliver a piece of the title's promise in the first 30 s, and name what's coming ("a takeover, lawsuits…") |
| 30–90 s | **The context cliff:** background without a person or stakes | Context only arrives *attached to* a choice someone makes; 3 context lines in a row at most |
| about 2–4 min | **The mid sag:** the first loop is closed and the next is weak | Re-hook with a bigger promise *before* closing the first loop; a turn or reveal at least every 30 s |
| repeated rhythm | **The pattern lull:** every section has the same shape (fact, fact, joke) | Vary section shapes and sentence lengths; change the visual device; drop in a skit or a debate |
| last 15% | **The false ending:** "so", "in conclusion", a summary, a moral | Never summarise; the last turn arrives in the final 15%, then one quiet closing line |
| anywhere | **Confusion:** two new names or numbers in one line, jargon, a time jump without a marker | One new thing per line; on-screen dates and labels; repeat a key name the second time it matters |
| anywhere | **Already know it:** the line repeats what the picture or a previous line said | Cut it. Let the picture carry it |

## The attention budget
- **Every 20–30 s (Shorts: every 8–12 s)** the viewer gets a *reward*: a reveal, a turn, a payoff, a joke, a sharp number.
- **Always at least one open loop.** Open the next loop before closing the current one.
- **Stakes rise.** Each chapter's stakes are bigger, closer to the viewer, or more personal than the last.
- **Contrast keeps the ear awake:** quick lines against a slow one, a joke after tension, silence before the payoff.
- **The visual changes every 2–5 s.** If the script can't support that, the line is abstract: make it concrete.

## Beat tags (one per line in script.md: `BEAT: …`)
`hook` · `promise` · `question` · `clue` · `reveal` · `turn` · `stakes` · `payoff` · `joke` · `callback` · `context` · `breather` · `reflection`.

- **Rewards** (they reset the boredom clock): `reveal`, `turn`, `payoff`, `joke`, `stakes`, `hook`.
- **Fuel** (they create curiosity): `question`, `clue`, `promise`.
- **Cost** (they spend attention, so use them sparingly): `context`, `breather`, `reflection`.

`script_check.py` builds a **retention map** from these tags: estimated time per line, and every stretch longer than the budget without a reward, every context run, every moment with no open loop (from the `## Loops` ledger), and the first-30-seconds check. It prints a bar per 15 s, so sags are visible at a glance.

## The phone test (mandatory, after every draft)
Read the script as three viewers, chunk by chunk (about 20–30 s each). For each chunk, each viewer writes one line: **still here** or **reaching for the phone, because ___**.
1. **The scroller:** knows nothing about the topic, half-watching, needs a reason every 20 s.
2. **The skeptic:** knows the topic, bored by anything familiar, catches errors and clichés.
3. **The fourteen-year-old:** smart but impatient; trips on jargon, long sentences and unexplained numbers.

Write the result as a `## Phone test` table in script.md. Fix every "reaching" before showing the draft: add a turn, cut context, move a reveal earlier, split a line, replace an abstract line with a picture. Then run the test again. A draft goes to the person only when all three stay for every chunk, or when you say plainly which chunk is still weak and why.

## Signs the script is working
You can't summarise any 30 s stretch as "and then some background". Each chapter ends on a line that makes the next chapter feel urgent. The ending lands something the opening planted. Reading it aloud, you want to know what happens next, even though you wrote it.
