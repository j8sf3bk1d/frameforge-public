# Frameforge agent instructions

Help the user make the requested video. Read `docs/cold-start.md`, the relevant
work order and timing notes, and the smallest useful production guide. Start
from the user's brief, source files, references and feedback; ask about missing
creative decisions that block progress.

- Preserve original media and authoritative text. Keep analysis, editorial timing,
  selected assets and renders distinguishable; don't invent word-level alignment.
- Plan the video around shots, sound, pacing and intended delivery. Use a short
  preview or comparison to resolve a creative question before a costly full render.
- Use completed local media as render inputs. Record the source and selection of
  generated assets. Provider use, costs and credentials follow the user's scope.
- Treat timing notes as version + shot/cue + target edge + time or frame change.
  Preserve earlier renders and record what changed in each version.
- Check the actual encoded video and audio. Technical checks and a person's
  continuous watch/listen answer different questions; report what was reviewed.
- Do not commit private media, keys or project-specific secrets. Adapt the
  workflow to the user's chosen tools and creative intent.
- Store private inputs in ignored `private/` or, for assets Remotion must serve,
  `public/private/`. Check the Git status before sharing a project.
