# Frameforge

Frameforge helps you make videos with a coding agent while keeping the creative
process easy to pick up again. A project retains its brief, source media, timing,
review notes, and numbered renders. The agent uses that context to assemble a
video, respond to precise editorial feedback, and produce a new version you
can compare with the last one.

This reference uses Codex and Remotion, with optional Midjourney and ElevenLabs
workflows. An agent can help coordinate those tools; you bring the finished
media into the project. You can substitute tools while keeping the same loop.

![Frameforge explainer preview](docs/assets/frameforge-explainer-preview.gif)

The preview is silent. [Download the 24-second explainer with audio](https://github.com/j8sf3bk1d/frameforge-public/raw/refs/heads/main/docs/assets/frameforge-explainer-web.mp4) · [How it was made](projects/frameforge-explainer/work-order.md)

| Original | Revised cut (+8 frames) |
|---|---|
| ![First Light original preview](docs/assets/first-light-v001.gif) | ![First Light revised preview](docs/assets/first-light-v002.gif) |

These silent previews show the included sample; the rendered MP4 has audio.

## How it fits together

```text
You + agent → brief, assets, timing, review notes → Remotion composition → MP4
                    ↑                                            |
                    └──────────── review and revision ────────────┘
```

The documents and project files preserve creative context; the agent writes and
adapts Remotion code to produce the intended video. Optional services can help
create media, but the composition reads completed local inputs. The included
`FirstLight` composition and `timing.json` demonstrate this workflow; they are
not a universal schema or renderer for every kind of video.

## Render the sample

You need Node.js 20 or later and npm. The first Remotion render may download a
browser. Review [Remotion's license](https://www.remotion.dev/docs/license) for
your use; its dependencies have their own terms.

To start your own repository, choose **Use this template** on GitHub and clone
the repository you create. To try the reference directly, run:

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
Run `npm run studio` to explore the composition and its frames interactively.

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

## Start another video

Create a new folder under `projects/` for a work order, timing and review notes.
Keep sensitive inputs under ignored `private/` (or `public/private/` when
Remotion must serve them). Files under `public/` can be served by the local
Remotion server; use trusted access and never put secrets there. Git ignores
do not protect files already tracked. Ask the agent to adapt the sample or write a new
composition and render entry point to suit the video's story, format and media.
The production guides and the revision/review approach are reusable; the sample
render command targets `FirstLight` specifically.

## Production guides

- [Video production loop](docs/video/production.md): brief, shots, timing, render, review.
- [Visual assets and Midjourney](docs/video/visual-assets.md): plan shots and return selected local media.
- [Audio, captions, and ElevenLabs](docs/video/audio-and-timing.md): narration, music, and timing notes.
- [Local transcription and captions](docs/video/transcription.md): make, review, and use timed cues.
- [Render and review](docs/video/review.md): check the encoded output and record revisions.
- [Work order and review templates](docs/video/templates.md).
- [Optional supporting workflows](docs/workflows/README.md): coordination, security, and other project practices.

Keep credentials and private media out of Git. The code and documentation are
MIT licensed; Remotion, providers, and media have separate terms. The explainer's
[video-wall stills](public/explainer/README.md) include prior work and brands.
