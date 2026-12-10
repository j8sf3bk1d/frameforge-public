# Frameforge

Frameforge is a starting point for making videos with a coding agent. Give the
agent a brief, source media, and timing notes; it can plan shots, assemble a
composition, render a draft, and make a new version from your feedback.

This reference uses Codex and Remotion, with optional Midjourney and ElevenLabs
workflows. You can substitute tools while keeping the same creative loop.

## Render the sample

You need Node.js 20 or later and npm. The first Remotion render may download a
browser. Review [Remotion's license](https://www.remotion.dev/docs/license) for
your use; its dependencies have their own terms.

```sh
git clone https://github.com/j8sf3bk1d/frameforge-public.git my-video
cd my-video
npm ci --ignore-scripts
npm run check
npm run render -- --output out/first-light-v001.mp4
```

Open `out/first-light-v001.mp4` and watch it with sound. The original sample
uses three locally drawn scenes and a generated tone. Its shot boundaries live
in [timing.json](projects/first-light/timing.json); the
[work order](projects/first-light/work-order.md) explains the creative intent.

To make it your own, open the repository in Codex and try:

> Read `AGENTS.md` and `docs/cold-start.md`. Help me make a video about [idea]
> for [audience]. My desired duration and format are [details]. My available
> audio, visuals, script, and references are [paths or descriptions]. Ask about
> any missing creative decisions, propose a short shot and timing plan, then
> create and render a first version for review.

For a timing revision, try: “In v001, move the S02 → S03 cut eight frames
later. Keep the audio and the rest of the timing unchanged; render v002.”
Copy `projects/first-light/timing.json` to `projects/first-light/timing-v002.json`,
then update S02's `end` and S03's `start` from 180 to 188 in the copy. Frame
ranges are start-inclusive and end-exclusive; at 30 fps eight
frames are about 0.27 seconds.

```sh
npm run render -- --timing projects/first-light/timing-v002.json --output out/first-light-v002.mp4
```

The render command refuses to overwrite an existing output. Keep source media
and earlier versions, and give review notes a version, shot or cue, and exact
edge or time change. The sample composition supports different frame rates and
durations through timing data; it uses a 1280×720 canvas. An agent can build
other Remotion compositions for your footage, narration, or music.

## Production guides

- [Video production loop](docs/video/production.md): brief, shots, timing, render, review.
- [Visual assets and Midjourney](docs/video/visual-assets.md): plan shots and return selected local media.
- [Audio, captions, and ElevenLabs](docs/video/audio-and-timing.md): narration, music, and timing notes.
- [Render and review](docs/video/review.md): check the encoded output and record revisions.
- [Work order and review templates](docs/video/templates.md).
- [Optional supporting workflows](docs/workflows/README.md): coordination, security, and other project practices.

Keep credentials and private media out of Git. This reference is MIT licensed;
Remotion and any provider or media you use have separate terms.
