# Testing cartoon-explainer: guide for testers

Thanks for testing! There are two ways to try it, depending on what you want to test.

## A. Script writing only (no setup, any Claude account)
Turns your story into a video script that's built to keep people watching.

1. Open Claude (claude.ai or the Claude desktop app).
2. **Settings → Capabilities**: turn on **Code execution and file creation**, then under **Skills** click **Upload skill** and pick `cartoon-explainer-script-0.1.0.zip` (you got it from the person who invited you, or from the repo's Releases page if you have access).
3. Start a new chat and say, for example:
   *"Use the cartoon-explainer-script skill. Here's my story: <paste your story, notes or a link>. It's for YouTube, a US audience, about 6 minutes."*
4. Claude first suggests 2–3 ways to tell the story, 3 opening hooks and the story spine. Pick one or give notes.
5. It writes the full script, checks where viewers would get bored, and fixes it before showing you.
6. Give notes like a normal person ("this part is boring", "make the hook scarier", "too complicated"). When you're happy, say **"approved"**.

## B. The full video pipeline (Claude Code, a bit technical)
Script → narrated, animated cartoon film.

1. Install: Claude Code, Node.js 18+, ffmpeg, Python 3 (macOS: `brew install node ffmpeg python`).
2. Send your GitHub username to the person who invited you; they add you to the private repo, and you accept the invite email.
3. Sign in to GitHub on your computer once: `gh auth login` (or any git login that can clone private repos).
4. In Claude Code run:
   ```
   /plugin marketplace add zeel7332/cartoon-explainer
   /plugin install cartoon-explainer@cartoon-explainer-market
   ```
   Updates later: `/plugin marketplace update cartoon-explainer-market`.
   (No GitHub? Unzip `cartoon-explainer-plugin-0.1.0.zip` and use `/plugin marketplace add /path/to/cartoon-explainer` instead.)
5. **Your own keys** (never shared):
   - Voice: create `elevenlabs.env` in your films folder containing `ELEVENLABS_API_KEY=your-key`. The free tier is enough for short tests.
   - Music and sound effects: run `npx hyperframes auth login` once (a free HeyGen sign-in).
6. In a folder for your films: "Write a cartoon explainer script about <story>". Approve it, then say "make the video".

## What we'd love you to test
1. **Your own story:** something you know well (a company, a person, a moment in history, a scandal).
2. **Give at least one "feeling" note:** "this is boring here", "doesn't flow", "sounds like AI". See whether the redraft actually fixes it.
3. **Read the first 30 seconds out loud.** Would you keep watching?
4. *(Pipeline testers)* Build the video from the approved script and watch it all the way through.

## Feedback form (copy, fill in and send back)
```
Tester name:
Which path: A (script) / B (video)
Story topic:

1. Hook: would you keep watching after the first 30 s?   1 2 3 4 5
2. Flow: did it feel like one story, or a list of facts?   1 2 3 4 5
3. Sounds human (5) or sounds like AI (1)?                1 2 3 4 5
4. Where (time or line) did you get bored or lose the thread, if anywhere?
5. Did the redraft fix your note? What did you ask, and what changed?
6. Any facts that were wrong or felt made up?
7. (Video) Did the pictures match the words? Anything ugly, broken or confusing?
8. The one thing you'd change:
```

## Privacy
Your stories, scripts and keys stay in your own Claude account and computer. Nothing is shared with the person who sent you this.
