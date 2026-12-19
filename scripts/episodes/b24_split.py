import os
import json, os, numpy as np
D = os.environ["EP_DIR"]
SP = json.load(open(f"{D}/spoken.json"))
# (display text, first spoken idx, last spoken idx); tokens consume 1 spoken word unless listed in MERGE
LINES = [   # Track B · B24 Iyyaka na'budu, between two prayers (My Prayer Ch.11 "Between Two Prayers: Carry the Light" p.56, the promise); 1:5 read in lines 1 and 9
    ('He gave his word at noon. His prayer had already named it.', 0, 11),
    ('Iyyaka na’budu. You alone we worship.', 12, 17),
    ('Prayer isn’t meant to keep you on the mat all day.', 18, 28),
    ('Something of it should stay in your heart.', 29, 36),
    ('Prayer is provision for the road, spent between two prayers.', 37, 46),
    ('When you make a promise, remember: You alone we worship.', 47, 56),
    ('If your prayer hasn’t changed your conduct yet, don’t despair.', 57, 66),
    ('Ask honestly: where did it break, between what I said and what I did?', 67, 80),
    ('Then return to prayer. Say it again, and mean it.', 81, 90),
    ('Iyyaka na’budu. Even in a promise made at noon.', 91, 99),
    ('Keeping your word is part of worship.', 100, 106),
    ('One phrase from your prayer, every day.', 107, 113),
]
PROMISE = False
MERGE = {}
MAXG, KEEP_LONG = 0.30, {0: 0.4, 1: 0.3, 3: 0.4, 4: 0.45, 6: 0.4, 8: 0.45, 9: 0.5, 10: 0.5}
LEAD = 0.03
ENDCARD = 2.0
HOLD = 0.5
QUIET_DB = -42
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
INTRA = 0.42   # long pauses inside a line (after "first.", "changed,") are tightened too
GAPS = []
for i in range(len(LINES)):
    for j in range(LINES[i][1], LINES[i][2]): GAPS.append((j, j + 1, INTRA))
    if i < len(LINES) - 1: GAPS.append((LINES[i][2], LINES[i + 1][1], KEEP_LONG.get(i, MAXG)))
for j0, j1, mx in GAPS:
    e = SP[j0][2]; s = SP[j1][1]
    g = s - e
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
if globals().get("PROMISE"):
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
