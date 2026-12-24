"""Sound design for AiPower30. Every time comes from aipower-timeline.json.

    python3 -m sfx sfx/cues/aipower.py
"""

from sfx.synth import blip, chime, click, envelope, impact, pad, pop, riser, whoosh

TIMELINE = "aipower-timeline.json"
OUT = "public/aipower-sfx.wav"
TARGET_LUFS = -14.0

# D major. The bed walks D -> Bm -> G -> A and resolves to D(add9) on the loop close.
D_LOW = [146.83, 220.0, 293.66, 369.99]            # D A D F#
BM = [123.47, 220.0, 293.66, 369.99]               # B A D F#
G = [98.0, 196.0, 293.66, 392.0]                   # G G D G... keep B: [98, 246.94, 293.66, 392]
A = [110.0, 220.0, 329.63, 554.37]                 # A A E C#
D_RES = [146.83, 220.0, 293.66, 440.0, 587.33]     # D A D A D
D_END = [146.83, 220.0, 329.63, 369.99, 587.33]    # D add9

LINE_NOTES = [293.66, 329.63, 369.99, 440.0]        # D4 E4 F#4 A4 across the pillars
NODE_NOTES = [587.33, 659.26, 739.99, 880.0, 987.77, 1174.66, 1318.51, 1479.98, 1760.0]  # D major pentatonic climb, 9 nodes
NODE_PAN = [0.0, 0.64, 0.98, 0.87, 0.34, -0.34, -0.87, -0.98, -0.64]  # follows the ring clockwise from the top


def score(mix, tl):
    s1, s2, s3, s4, s5 = tl["s1"], tl["s2"], tl["s3"], tl["s4"], tl["s5"]
    dur = tl["duration"]
    put = mix.put

    close = s3["close"]
    volume = envelope([
        (0, 0), (1.2, 1.0),
        (s3["riser"], 1.0), (close - 0.05, 1.3), (close + 0.25, 0.4),
        (close + 1.1, 1.1),
        (s5["grid"], 1.0), (s5["mark"], 1.15),
        (dur - 1.0, 1.0), (dur, 0),
    ])
    mix.put_stereo(0, *pad(dur, [
        (0, D_LOW),
        (s2["p2"], BM),
        (s2["p4"], G),
        (s3["drawOn"], A),
        (close, D_RES),
        (s5["grid"], D_END),
    ], volume=volume), gain=0.03)

    # --- s1: hook ---
    put(s1["eyebrow"], whoosh(0.45, 300, 1900, peak=0.4), 0.1, -0.3)
    for i, w in enumerate([s1["line1"], s1["line2"]]):
        put(w, whoosh(0.3, 500, 2400, peak=0.45), 0.1, -0.25)
        put(w + 0.5, blip(110 if i == 0 else 98, dur=0.32, tau=0.08), 0.2)
    put(s1["sub"], click(2100), 0.12, -0.2)
    put(s1["exit"], whoosh(0.4, 2400, 600, peak=0.4), 0.12)

    # --- s2: four pillars ---
    for i, key in enumerate(["p1", "p2", "p3", "p4"]):
        p = s2[key]
        put(p, whoosh(0.4, 450, 2200, peak=0.45), 0.11, -0.2)
        put(p + s2["line2"] + 0.45, blip(LINE_NOTES[i], dur=0.45, tau=0.12), 0.15, -0.25)
        put(p + s2["visual"] + 0.1, pop(650 + i * 140, 300 + i * 70), 0.2, 0.4)
    # pillar-specific accents, panned to the visual
    for j in range(3):  # staff card: tasks tick themselves done
        put(s2["p1"] + 0.75 + j * 0.3, click(1600 + j * 200), 0.12, 0.35)
        put(s2["p1"] + 0.87 + j * 0.3, blip(587.33 + j * 73, dur=0.35, tau=0.1), 0.1, 0.4)
    for j in range(6):  # content hub chips
        put(s2["p2"] + 0.72 + j * 0.09, click(1500 + j * 160), 0.1, 0.25 + 0.08 * (j % 3))
    for j in range(4):  # board table: chairs slide in
        put(s2["p3"] + 0.58 + j * 0.12, click(1300 + j * 190), 0.09, 0.3)
    for j, n in enumerate([587.33, 659.26, 739.99, 880.0]):  # the CMO arc draws its seat
        put(s2["p3"] + 0.85 + j * 0.25, blip(n, dur=0.4, tau=0.12), 0.09, 0.35)
    put(s2["p3"] + 1.85, pop(880, 420), 0.2, 0.45)  # the badge takes its seat
    put(s2["p4"] + 1.45, pop(980, 420), 0.2, 0.5)  # customer-for-life chip
    put(s2["exit"], whoosh(0.5, 2600, 500, peak=0.45), 0.14)

    # --- s3: the growth loop (hero) ---
    put(s3["drawOn"], whoosh(0.7, 350, 2600, peak=0.4), 0.13)
    for i, n in enumerate(s3["nodes"]):
        put(n, click(1700 + i * 150), 0.2, NODE_PAN[i])
        put(n + 0.01, blip(NODE_NOTES[i], dur=0.5, tau=0.14), 0.15, NODE_PAN[i])
    put(s3["riser"], riser(close - s3["riser"], 220, 4800), 0.2)
    put(close, impact(1.3), 0.32)
    put(close + 0.02, whoosh(0.6, 3600, 700, peak=0.35), 0.1)
    put(s3["title"], chime([587.33, 739.99, 880.0], dur=1.9, tau=0.65), 0.16)
    put(s3["exit"], whoosh(0.45, 2400, 500, peak=0.4), 0.12)

    # --- s4: promise ---
    for i, w in enumerate([s4["line1"], s4["line2"]]):
        put(w, whoosh(0.3, 500, 2400, peak=0.45), 0.1, -0.15 + i * 0.3)
        put(w + 0.5, blip(146.83 if i == 0 else 110, dur=0.34, tau=0.08), 0.2)
    put(s4["sub"], click(2100), 0.1)
    put(s4["exit"], whoosh(0.45, 2200, 500, peak=0.4), 0.12)

    # --- s5: end card ---
    put(s5["grid"], whoosh(0.8, 300, 1600, peak=0.35), 0.09)
    put(s5["mark"], chime([587.33, 739.99, 880.0, 1174.66], dur=2.4, tau=0.9), 0.17)
    put(s5["mark"] + 0.05, whoosh(0.5, 600, 3000, peak=0.4), 0.08)
    put(s5["by"], click(2400), 0.1)
    for i, tg in enumerate(s5["tag"]):
        put(tg, blip(NODE_NOTES[i], dur=0.4, tau=0.11), 0.14, -0.3 + i * 0.3)
    put(s5["rule"], whoosh(0.5, 900, 3200, peak=0.3, q=0.5), 0.06)
    # call to action: a small, warm lift
    put(s5["cta"], chime([880.0, 1174.66], dur=1.6, tau=0.6), 0.1)
    put(s5["cta"], blip(1174.66, dur=0.5, tau=0.14), 0.08, 0.1)
