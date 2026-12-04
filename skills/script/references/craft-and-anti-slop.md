# Writing that doesn't sound like AI

The viewer should feel one sharp person telling a story they love, never a machine listing facts. These passes are mandatory for every draft: run them in order before showing anything.

## 1. Architecture: the story has a spine before it has sentences
- **One character with a want and a flaw.** (Buffett wants every dollar to work. His flaw: one day, pride beat maths.) The flaw is what makes the story a story.
- **A causal chain.** Each beat happens *because of* the last one. Join beats with **but / so / which means / because**. If two beats join only with "and then" or "also", one of them is in the wrong place or should go.
- **A loop ledger.** Every question you plant in the viewer's head is written down with the line that answers it (`## Loops` in script.md). Plant the next loop *before* closing the current one, so there's never a moment with nothing left to wait for. Every loop closes by the end.
- **Setups and payoffs.** A detail planted early (the bicycle on a tax form) pays off later (the habits were a system). If something is planted and never paid, cut it; if something pays off and was never planted, plant it.
- **A turn every 45–90 s in long-form**: something the viewer believed flips.

## 2. Scenes, not summaries
- Put the viewer **in a moment**: a year, a place, an object, a person doing something ("A few weeks later, the offer arrives in the mail").
- **Concrete beats abstract.** Not "he was frugal" but "he lived in the house he bought in 1958 for thirty-one thousand five hundred dollars."
- **Show the number's meaning**: "twelve and a half cents a share", then what it amounted to, then what it cost.
- **Let quotes be real.** Use the person's own words, sourced. Never invent dialogue for a real person; a cartoon reenactment uses only things the sources say happened.

## 3. Line craft (read every line out loud)
- One idea per sentence. Mostly 6–16 words; one long sentence now and then for rhythm, then a short one to land it.
- Spoken English: contractions, plain verbs, "about" instead of "approximately". If you wouldn't say it to a friend at dinner, rewrite it.
- **Numbers as spoken:** "eleven fifty a share", "a hundred and fifty billion dollars". Round when precision doesn't matter, be exact when it's the point (12½ cents).
- **The last word of a line carries the weight.** Put the surprise at the end: "…and he owed the government seven."
- **Transitions are the viewer's own questions,** answered in the next line ("So why would he do that?"). Use them sparingly; most of the time a good causal chain needs no signposting.
- **Specific verbs:** "shook on it", "mailed", "fired". Not "made a decision to", "ended up".

## 4. Slop audit: delete or rewrite on sight
`script_check.py` flags many of these automatically.
- **Filler openers:** "Let's dive in", "In this video", "Buckle up", "Picture this", "Imagine a world", "Have you ever wondered", "Today we're going to".
- **Fake suspense:** "But here's the thing", "Here's the kicker", "Here's where it gets interesting", "Little did he know", "Plot twist", "But wait, there's more", "You won't believe".
- **Empty grandeur:** "game-changer", "revolutionary", "legendary", "iconic", "unprecedented", "the rest is history", "changed everything forever", "a testament to", "in the world of", "navigating", "landscape", "journey", "tapestry", "delve", "realm", "unlock", "harness".
- **Formula shapes:** "It's not X, it's Y" more than once a film; lists of three adjectives; every paragraph ending in a punchy one-word sentence; rhetorical question chains ("Why? How? What happened next?"); "Fast forward to…"; "And that's not all"; "Spoiler alert".
- **Hedge stacks:** "arguably", "perhaps one of the most", "it could be said".
- **Moralising wrap-ups:** "The lesson here is…", "And that teaches us…". Let the story land the meaning; one quiet closing line at most.
- **Generic lines:** if a line could appear in a video about any other person, it's slop. Make it belong to this story or cut it.

## 5. Final passes
1. **Causality pass:** read only the first word of each line's logic: but / so / because. Fix any "and then".
2. **Loop pass:** every loop has a payoff line; the gap between closing one loop and opening the next is never more than one line.
3. **Specificity pass:** underline every abstract noun; replace half of them with a thing you could draw.
4. **Picture pass:** every line has a `CUE` an animator could draw in one sentence. No picture means rewrite.
5. **Cut 10–15%.** The first draft is always fat. Cut lines that repeat, explain what the picture already shows, or slow the run-up to a payoff.
6. **Ear pass:** read it out loud at speaking pace. Anything you stumble on gets rewritten.
7. **Fact pass:** every number and claim maps to `## Facts`; disputed figures use "about", "by his own estimate", "reportedly".

## The sound of it: a before and after
> **Slop:** "Warren Buffett is one of the most legendary investors of all time. But here's the thing: his journey to building Berkshire Hathaway began with a surprising mistake that would change everything."
>
> **Story:** "Warren Buffett died on December 1st, worth about a hundred and fifty billion dollars. Almost all of it sat inside one company. And he only owned that company because a man tried to cheat him out of twelve and a half cents."
