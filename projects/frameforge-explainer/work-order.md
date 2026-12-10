# Frameforge explainer — work order

**Audience:** Someone discovering the public repository.
**Outcome:** Show how a video develops from an idea through agent-assisted
production and precise feedback into a reviewable render.
**Format:** 24 seconds, 1280×720, 30 fps, kinetic text and an original ambient
sound bed. The background video wall uses stills from Frameforge productions.

| Time | Beat |
|---|---|
| 0–4s | Frameforge: make videos with a coding agent. |
| 4–8s | Start with a brief, source media, and an idea. |
| 8–12s | The agent builds the story, timing, and composition. |
| 12–16s | Watch the render and give a precise note. |
| 16–20s | Render a new version; keep the old one. |
| 20–24s | Pick it up again and keep creating. |

**Review:** Check all cuts and frame edges, decode output, listen to the sound
bed, and inspect legibility at native and preview sizes. Keep technical checks
separate from a human creative review. No automatic provider integration is
claimed.

**Reproduce:** `npx remotion render src/index.jsx FrameforgeExplainer out/frameforge-explainer-v003.mp4`.
The v002 render is linked from the README; its source composition is
`src/explainer.jsx`. The soundtrack is an original synthesized ambient bed.
