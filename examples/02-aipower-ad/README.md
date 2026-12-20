# 02 · AIPower AI Marketing — 30 s brand ad

30 s · 1920×1080 · 30 fps · stereo, −14 LUFS · source: [`src/aipower/`](../../src/aipower/) · timeline: [`aipower-timeline.json`](../../aipower-timeline.json) · cues: [`sfx/cues/aipower.py`](../../sfx/cues/aipower.py)

A 30-second advertising cutdown of AIPower's 54-second "AI Marketing" brand film, rebuilt
entirely in code. It keeps the film's structure and visual language — deep navy, flowing
blue→teal light ribbons, teal eyebrow labels over bold white headlines, the AIPOWER footer
rule — and compresses its arc:

1. Hook — "The future of marketing is not another tool."
2. Four pillars, 3 s each, with procedural visuals: Creative Studio (card fan),
   Content Hub (hub-and-spokes), Marketing Intelligence (chart that decides),
   Loyalty & Engagement (rewards card).
3. Hero moment — the Continuous Growth Loop drawing itself closed
   (Create → Distribute → Analyze → Engage → Optimize), riser into one impact.
4. "From campaigns to customer growth."
5. End card — the AIMarketing wordmark, "Create. Connect. Grow."

## Prompt

> Create 30s advertising for AIPower Marketing as the attachment #1 (0:54s) suggested
> using the best possible skill set of 63 repo chosen.

(Attachment #1: `AIPOWER_AI_Marketing_Brand_Film_54s.mp4`, plus a vertical launch cut,
a 15 s cutdown, a logo-reveal sting and the AI Marketing logo.)

## Render

```bash
npx remotion render AiPower30 out/aipower-silent.mp4
python3 -m sfx sfx/cues/aipower.py
ffmpeg -y -i out/aipower-silent.mp4 -i public/aipower-sfx.wav -map 0:v -map 1:a \
  -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest out/aipower-ai-marketing-30s.mp4
```
