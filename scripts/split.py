import os
import json, os, numpy as np
D = os.environ["EP_DIR"]
SP = json.load(open(f"{D}/spoken.json"))
# (display text, first spoken idx, last spoken idx); tokens consume 1 spoken word unless listed in MERGE
LINES = [   # ep17 shanaan (the last two lines are the follow line, spoken over the end card)
    ("Don't let hatred make you unjust.", 0, 5),
    ('Ever.', 6, 6),
    ("One word: shana'ān.", 7, 9),
    ('Hatred.', 10, 10),
    ("The Qur'an says:", 11, 13),
    ('“Do not let your hatred of a people', 14, 21),
    ('lead you away from justice.', 22, 26),
    ('Be just; that is nearer', 27, 31),
    ('to God-consciousness.”', 32, 34),
    ('Hatred can start with an honourable feeling:', 35, 41),
    ('sorrow for people who suffer,', 42, 46),
    ('anger at injustice.', 47, 49),
    ('But these feelings can be exploited.', 50, 55),
    ('Grief, turned into hatred.', 56, 59),
    ('Anger at one injustice,', 60, 63),
    ('into permission for another.', 64, 67),
    ('Not everyone who appeals to your emotions', 68, 74),
    ('is guiding you towards good.', 75, 79),
    ("Here's the hard part.", 80, 83),
    ('Islam does not allow even justified anger', 84, 90),
    ('to break the scale of justice.', 91, 96),
    ('Justice is not a garment worn among friends', 97, 104),
    ('and removed in front of opponents.', 105, 110),
    ('It is a balanced scale that remains true,', 111, 118),
    ('whether the person before it is loved or disliked.', 119, 127),
    ("So, don't let hatred make you unjust.", 128, 134),
    ('Be honest: who is harder to be fair to,', 135, 143),
    ('someone you love, or someone you dislike?', 144, 150),
    ('Tell me below.', 151, 153),
    ("One Qur'anic word a day.", 154, 158),
    ("Follow for tomorrow's.", 159, 161),
]
VOICE_END_LINE = 29   # ep17: the end card starts with the follow line
PROMISE = True
MERGE = {'God-consciousness.”': 2}
MAXG, KEEP_LONG = 0.3, {1: 0.4, 3: 0.4, 4: 0.4, 8: 0.4, 11: 0.35, 12: 0.35, 15: 0.35, 17: 0.4, 18: 0.4, 20: 0.4, 22: 0.4, 24: 0.4, 25: 0.35, 27: 0.35, 28: 0.4}
LEAD = 0.03
ENDCARD = 3.2
HOLD = 0.8
VOICE_END_LINE = globals().get('VOICE_END_LINE')
QUIET_DB = -42   # gap trimming only removes audio this quiet (added ep07: protects word tails)

src = f"{D}/src.wav"
audio = None
if os.path.exists(src):
    import soundfile as sf
    audio, sr = sf.read(src)
    if audio.ndim > 1: audio = audio.mean(1)
def rms_db(t0, t1):
    if audio is None: return -99
    s = audio[int(t0 * sr):int(t1 * sr)]
    return 20 * np.log10(np.sqrt((s ** 2).mean()) + 1e-9) if len(s) else -99

# --- gap trimming: remove audio inside long silences between lines ---
cuts = []   # (source time, seconds removed)  — removal region ends just before next line onset
for i in range(len(LINES) - 1):
    e = SP[LINES[i][2]][2]; s = SP[LINES[i + 1][1]][1]
    g = s - e; mx = KEEP_LONG.get(i, MAXG)
    if g > mx:
        rem = g - mx; a, b = s - 0.08 - rem, s - 0.08
        # slide region later/earlier is not needed: verify it is quiet
        if audio is not None and rms_db(a, b) > -45:
            # find the quietest window of length rem inside [e, s]
            best = None
            for t in np.arange(e, s - rem, 0.01):
                v = rms_db(t, t + rem)
                if best is None or v < best[0]: best = (v, t)
            a, b = best[1], best[1] + rem
            # still not silent (word tail or breath under a short timestamp gap): shrink the cut until it is
            while rem > 0.04 and rms_db(a, b) > QUIET_DB:
                rem -= 0.02
                best = min((rms_db(t, t + rem), t) for t in np.arange(e, s - rem, 0.01))
                a, b = best[1], best[1] + rem
            if rms_db(a, b) > QUIET_DB: continue
        cuts.append((a, b))
if globals().get('LEAD') is not None:
    s0 = SP[LINES[0][1]][1] - LEAD
    if s0 > 0.05:
        if audio is not None:
            while s0 > 0.05 and rms_db(0, s0) > QUIET_DB: s0 -= 0.02
        if s0 > 0.05: cuts.insert(0, (0.0, s0))
def shift(t):
    d = 0.0
    for a, b in cuts:
        if t >= b: d += b - a
        elif t > a: d += t - a
    return t - d

lines = []
for txt, a, b in LINES:
    toks = txt.split(); ws = SP[a:b + 1]; k = 0; words = []
    for tk in toks:
        n = MERGE.get(tk, 1); grp = ws[k:k + n]; k += n
        words.append([tk, shift(grp[0][1]), shift(grp[-1][2])])
    assert k == len(ws), (txt, k, len(ws))
    lines.append({"text": txt, "words": words, "start": words[0][1], "end": words[-1][2]})
if VOICE_END_LINE is not None:
    voice_end = lines[VOICE_END_LINE]["start"] - 0.12; total = max(voice_end + ENDCARD, lines[-1]["end"] + 1.2)
elif globals().get("PROMISE"):
    voice_end = lines[-2]["end"] + 0.6 + HOLD; total = max(voice_end + ENDCARD, lines[-1]["end"] + 1.0)
else:
    voice_end = lines[-1]["end"] + 0.6; total = voice_end + ENDCARD
if audio is not None:
    keep = np.ones(len(audio), bool)
    for a, b in cuts:
        ia, ib = int(a * sr), int(b * sr); keep[ia:ib] = False
    # 10 ms crossfade-free splice is safe because regions are silent
    # micro-fades at every splice (6 ms out / 6 ms in) so cuts never click; timing unchanged
    fade = int(0.006 * sr); env = np.ones(len(audio))
    for a, b in cuts:
        ia, ib = int(a * sr), int(b * sr)
        env[max(0, ia - fade):ia] = np.linspace(1, 0, ia - max(0, ia - fade))
        env[ib:ib + fade] = np.linspace(0, 1, len(env[ib:ib + fade]))
    y = (audio * env)[keep]
    y = np.concatenate([y, np.zeros(max(0, int(total * sr) - len(y)))])[:int(total * sr)]
    sf.write(f"{D}/voice_raw.wav", y.astype(np.float32), sr, subtype="FLOAT")
    print("audio", sr, round(len(y) / sr, 2), "cut regions dB:", [round(rms_db(a, b)) for a, b in cuts])
json.dump({"lines": lines, "voice_end": voice_end, "total": total}, open(f"{D}/timeline.json", "w"), indent=1)
for l in lines: print(f'{l["start"]:6.2f} {l["end"]:6.2f}  {l["text"]}')
print("removed", round(sum(b - a for a, b in cuts), 2), "voice_end", round(voice_end, 2), "total", round(total, 2))
