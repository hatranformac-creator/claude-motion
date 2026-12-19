"""Sound design for BirthdayVideo. Every time comes from src/birthday/timeline.json.

    python3 -m sfx sfx/cues/birthday.py
"""

import random

from sfx.synth import blip, chime, click, envelope, impact, pad, pop, riser, scratch, whoosh

TIMELINE = "src/birthday/timeline.json"
OUT = "public/birthday-sfx.wav"
TARGET_LUFS = -14.0

# A major. The bed sits on Amaj(add9) and lifts to A6/9 on the burst.
BED_A = [110.0, 220.0, 277.18, 329.63, 493.88]
BED_B = [110.0, 220.0, 329.63, 440.0, 554.37, 659.26]
WORD_NOTES = [440.0, 554.37, 659.26]          # A4  C#5  E5
WISH_NOTES = [659.26, 739.99, 880.0]          # E5  F#5  A5
BURST_CHORD = [880.0, 1108.73, 1318.51]       # A5  C#6  E6
FINAL_CHORD = [1108.73, 1318.51, 1760.0]      # C#6 E6  A6


def score(mix, tl):
    s1, s2, s3, s4 = tl["s1"], tl["s2"], tl["s3"], tl["s4"]
    dur = tl["duration"]
    put = mix.put

    # Bed: present from the start, ducked hard through the dark beat, lifted on the burst.
    duck, lift = s1["blow"], s2["burst"]
    volume = envelope([
        (0, 0), (1.2, 1), (duck, 1), (duck + 0.25, 0.3),
        (lift, 0.3), (lift + 0.4, 1.2), (dur - 1.4, 1.1), (dur, 0),
    ])
    mix.put_stereo(0, *pad(dur, [(0, BED_A), (lift, BED_B)], volume=volume), gain=0.03)

    # s1: label, the match strike, "Make a wish."
    put(s1["label"], whoosh(0.3, 500, 2200, peak=0.4), 0.08)
    put(s1["ignite"] - 0.12, scratch(0.22), 0.12, -0.1)
    put(s1["ignite"], whoosh(0.4, 300, 2000, peak=0.25), 0.14)
    put(s1["ignite"] + 0.04, blip(659.26, dur=0.45, tau=0.14), 0.14)
    for i in range(3):
        w = s1["line"] + i * 0.09
        put(w, whoosh(0.28, 500, 2400, peak=0.45), 0.09, -0.25 + i * 0.25)
        put(w + 0.12, blip(WORD_NOTES[i], dur=0.4, tau=0.1), 0.16)
    put(s1["exit"], whoosh(0.4, 600, 3000, peak=0.4), 0.12)

    # The blow-out: a breath of air, then the room goes quiet.
    put(s1["blow"] - 0.1, whoosh(0.55, 2400, 350, peak=0.3, q=0.4), 0.2)

    # One riser, ending exactly on the burst.
    put(s1["exit"], riser(s2["burst"] - s1["exit"], 220, 4800), 0.16)

    # s2: the hero moment — impact, bell chord, confetti sparkle, title lands.
    put(s2["burst"], impact(1.3), 0.3)
    put(s2["burst"], whoosh(0.6, 400, 5200, peak=0.25), 0.2)
    put(s2["burst"] + 0.05, chime(BURST_CHORD, dur=2.0, tau=0.7), 0.17)
    rng = random.Random(19)
    for i in range(10):
        t = s2["burst"] + 0.08 + i * 0.07 + rng.random() * 0.05
        put(t, click(2200 + rng.random() * 1800, dur=0.04), 0.05 + rng.random() * 0.05,
            rng.uniform(-0.8, 0.8))
    for i, w in enumerate([s2["word1"], s2["word2"]]):
        put(w, whoosh(0.3, 600, 2600, peak=0.45), 0.12, -0.15 + i * 0.3)
        put(w + 0.14, blip([440.0, 554.37][i], dur=0.5, tau=0.14), 0.18)
    put(s2["settle"], click(2000), 0.1, 0.2)
    put(s2["settle"] + 0.02, blip(880.0, dur=0.35, tau=0.1), 0.08, 0.2)
    put(s2["exit"], whoosh(0.45, 3000, 500, peak=0.4), 0.14)

    # s3: three wishes, rising through the scale, sweeping the stereo field.
    put(s3["label"], whoosh(0.3, 500, 2200, peak=0.4), 0.07)
    for i, t in enumerate(s3["lines"]):
        pan_pos = -0.3 + i * 0.3
        put(t, whoosh(0.3, 500, 2400, peak=0.45), 0.1, pan_pos)
        put(t + 0.12, blip(WISH_NOTES[i], dur=0.5, tau=0.14), 0.16, pan_pos)
    put(s3["exit"], whoosh(0.45, 2800, 500, peak=0.4), 0.12)

    # s4: the spark blooms, the sign-off resolves home.
    put(s4["spark"], whoosh(0.5, 300, 2600, peak=0.35), 0.12)
    put(s4["spark"] + 0.06, chime(FINAL_CHORD, dur=2.2, tau=0.8), 0.15)
    for i in range(2):
        w = s4["line"] + i * 0.14
        put(w, whoosh(0.28, 500, 2300, peak=0.45), 0.08, -0.15 + i * 0.3)
        put(w + 0.12, blip([554.37, 440.0][i], dur=0.5, tau=0.16), 0.13)
    put(s4["footer"], click(1800), 0.08)
