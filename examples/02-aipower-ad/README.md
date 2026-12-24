# 02 · AIPower AI Marketing — 30 s consumer ad (EN + VN captions)

30 s · 1920×1080 · 30 fps · stereo, −14 LUFS · source: [`src/aipower/`](../../src/aipower/) · timeline: [`aipower-timeline.json`](../../aipower-timeline.json) · cues: [`sfx/cues/aipower.py`](../../sfx/cues/aipower.py)

A 30-second consumer-facing ad for AIPower's "AI Marketing", built entirely in code and
revised over four rounds of feedback. The look follows the brand's logo-reveal sting:
white background, a touch of blue and green — drifting dot grids, thin light ribbons,
white cards, the real AIMarketing logo. English headlines carry the story; Vietnamese
captions run in a bottom pill. The copy is learnt from AIPOWER's 95 s Vietnamese
introduction film:

1. Hook — "Every business has a bigger destination." (Mỗi doanh nghiệp đều có một đích
   đến lớn hơn.)
2. Four pillars, 3 s each, procedural visuals: a digital-staff card ticking its work done
   ("You dream it. AI creates it."), a hub-and-spokes channel ring ("Your story, on every
   screen."), a top-down boardroom table where an AI CMO badge draws itself a seat
   ("An AI CMO at your table."), a rewards card ("Turn customers into family.").
3. Hero moment — the 9-step CMO loop (Assess → Analyze → Position → Strategize → Plan →
   Execute → Measure → Optimize → Scale) drawing itself closed; riser into one impact.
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

## Render

```bash
npx remotion render AiPower30 out/aipower-silent.mp4
python3 -m sfx sfx/cues/aipower.py
ffmpeg -y -i out/aipower-silent.mp4 -i public/aipower-sfx.wav -map 0:v -map 1:a \
  -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest out/aipower-ai-marketing-30s-vn.mp4
```
