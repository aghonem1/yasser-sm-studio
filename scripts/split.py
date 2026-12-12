import os
import json, os, numpy as np
D = os.environ["EP_DIR"]
SP = json.load(open(f"{D}/spoken.json"))
# (display text, first spoken idx, last spoken idx); tokens consume 1 spoken word unless listed in MERGE
LINES = [   # ep25 al-adl (the last two lines are the follow line, spoken over the end card)
    ("Returning a greeting is justice. The Qur'an commands a second thing.", 0, 10),
    ('The first is al-‘adl: justice.', 11, 15),
    ('It gives people what is rightly theirs.', 16, 22),
    ('God says:', 23, 24),
    ('“Surely, God commands justice and kindness.”', 25, 30),
    ('Kindness goes further.', 31, 33),
    ('It adds generosity, care and grace.', 34, 39),
    ('We act justly when we return a greeting.', 40, 47),
    ('We act kindly when we return it with something better.', 48, 57),
    ('We act justly when we do not harm a neighbour.', 58, 67),
    ('We act kindly when we ask about him,', 68, 75),
    ('support him, and stand beside him in difficulty.', 76, 83),
    ('Justice prevents harm.', 84, 86),
    ('Kindness actively creates good.', 87, 90),
    ('Justice is the foundation', 91, 94),
    ('upon which a good society stands.', 95, 100),
    ('Kindness is the warmth', 101, 104),
    ('that makes it worth living in.', 105, 110),
    ('Islam does not seek only a society', 111, 117),
    ('whose members avoid wronging one another.', 118, 123),
    ('It seeks a society in which they help one another.', 124, 133),
    ('Return the greeting.', 134, 136),
    ('Then return it with something better.', 137, 142),
    ("One Qur'anic word a day.", 143, 147),
    ("Follow for tomorrow's.", 148, 150),
]
VOICE_END_LINE = 23   # ep25: the end card starts with the follow line
MERGE = {}
MAXG, KEEP_LONG = 0.27, {0: 0.35, 2: 0.35, 4: 0.5, 6: 0.3, 8: 0.4, 11: 0.4, 13: 0.4, 15: 0.3, 17: 0.4, 19: 0.3, 20: 0.5, 21: 0.3, 22: 1.8}
PAD = {23: 1.3}   # ep25: hold the sendable line before the end card (KEEP_LONG[22] keeps it)
DROP = []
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
for li, dur in sorted(globals().get('PAD', {}).items(), reverse=True):
    e = SP[LINES[li - 1][2]][2]; s = SP[LINES[li][1]][1]
    if audio is not None:
        w = int(0.01 * sr); best = None
        for tt in np.arange(e + 0.02, s - 0.03, 0.005):
            v = np.sqrt((audio[int(tt * sr) - w:int(tt * sr) + w] ** 2).mean())
            if best is None or v < best[0]: best = (v, tt)
        tp = best[1] if best else (e + s) / 2
        i = int(tp * sr); f = int(0.006 * sr)
        a1 = audio[:i].copy(); a2 = audio[i:].copy(); a1[-f:] *= np.linspace(1, 0, f); a2[:f] *= np.linspace(0, 1, f)
        audio = np.concatenate([a1, np.zeros(int(dur * sr)), a2])
    else:
        tp = (e + s) / 2
    SP = [[w0, a0 + (dur if a0 >= tp else 0), b0 + (dur if b0 >= tp else 0)] for w0, a0, b0 in SP]
    print('pad', li, round(tp, 3), dur)
def rms_db(t0, t1):
    if audio is None: return -99
    s = audio[int(t0 * sr):int(t1 * sr)]
    return 20 * np.log10(np.sqrt((s ** 2).mean()) + 1e-9) if len(s) else -99

# --- gap trimming: remove audio inside long silences between lines ---
cuts = []   # (source time, seconds removed)  — removal region ends just before next line onset
DROPS = globals().get('DROP', [])
for li, ni, keepg in DROPS:   # cut spoken words between li and ni (exclusive), keeping keepg seconds of the gap
    cuts.append((SP[li][2] + keepg / 2, SP[ni][1] - keepg / 2))
for i in range(len(LINES) - 1):
    e = SP[LINES[i][2]][2]; s = SP[LINES[i + 1][1]][1]
    if any(LINES[i][2] == li and LINES[i + 1][1] == ni for li, ni, _ in DROPS): continue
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
