# 02 · AIPower AI Marketing — 30 s consumer ad (EN + VN captions)

30 s · 1920×1080 · 30 fps · stereo, −14 LUFS · source: [`src/aipower/`](../../src/aipower/) · timeline: [`aipower-timeline.json`](../../aipower-timeline.json) · cues: [`sfx/cues/aipower.py`](../../sfx/cues/aipower.py)

A 30-second consumer-facing ad for AIPower's "AI Marketing", built entirely in code and
revised over five rounds of feedback. The art style is a soft isometric miniature world
(`src/aipower/iso.tsx`, a ~100-line SVG projection kit: extruded boxes, cylinders and
floor-ellipse arcs — no 3D library), on white with the brand's blue and green: an iso
diamond grid, drifting dots, floating islands that bob in the distance, and one small
world per scene. English headlines carry the story; Vietnamese captions run in a bottom
pill. The copy is learnt from AIPOWER's 95 s Vietnamese introduction film:

1. Hook — "Every business has a bigger destination." (Mỗi doanh nghiệp đều có một đích
   đến lớn hơn.)
2. Four pillars, 3 s each, one isometric diorama each: an AI worker block drafting posts
   that tick themselves done ("You dream it. AI creates it."), a channel plaza — one hub,
   six screens wired across the floor ("Your story, on every screen."), a round table
   where a green arc draws the AI CMO its seat ("An AI CMO at your table."), a membership
   card on a pedestal with hearts rising ("Turn customers into family.").
3. Hero moment — the 9-step CMO loop (Assess → Analyze → Position → Strategize → Plan →
   Execute → Measure → Optimize → Scale) drawn as an ellipse on the world floor; riser
   into one impact, then the nodes carousel around the ring.
4. "We walk with you, every step of the way." (Đồng hành cùng bạn.)
5. End card — particles gather into the AIMarketing logo, "Create. Connect. Grow.",
   CTA "Talk to an expert · aipower.vn".

## Prompts

> Create 30s advertising for AIPower Marketing as the attachment #1 (0:54s) suggested
> using the best possible skill set of 63 repo chosen.

> Use the motion and logo correctly in the attached. Have Vietnamese subtitle in the
> bottom caption while keep English as is. I need white background with a touch of blue
> and green dot

> Make it more inspirational and consumer-facing without using any paid app, just by code

> Copy learnt from this video yet using video creation by code not paid apps
> (attachment: `AIPOWER_Introduction_VN_20261224.mov`, 95 s) — You can change the
> picture too by code, no need to keep the current one

> Can you change art style. Still using code but another art style
> (chosen: isometric world)

## Render

```bash
npx remotion render AiPower30 out/aipower-silent.mp4
python3 -m sfx sfx/cues/aipower.py
ffmpeg -y -i out/aipower-silent.mp4 -i public/aipower-sfx.wav -map 0:v -map 1:a \
  -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest out/aipower-ai-marketing-30s-iso.mp4
```
