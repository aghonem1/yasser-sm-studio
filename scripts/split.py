import os
import json, os, numpy as np
D = os.environ["EP_DIR"]
SP = json.load(open(f"{D}/spoken.json"))
# (display text, first spoken idx, last spoken idx); tokens consume 1 spoken word unless listed in MERGE
LINES = [   # ep22 jazaa (the last two lines are the follow line, spoken over the end card)
    ('Not Muslim,', 0, 1),
    ('but kind to you?', 2, 5),
    ("Don't be cold.", 6, 8),
    ('One word: jazā’.', 9, 11),
    ('Reward.', 12, 12),
    ('We deal with people by their actions,', 13, 19),
    ('not by guesses about their final account.', 20, 26),
    ('A neighbour who respects your rights', 27, 32),
    ('deserves respect.', 33, 34),
    ('A colleague who is honest', 35, 39),
    ('deserves recognition.', 40, 41),
    ('A friend who stands by you in difficulty', 42, 49),
    ('deserves gratitude.', 50, 51),
    ('Whatever his religion.', 52, 54),
    ("The Qur'an asks:", 55, 57),
    ('“Is the reward for goodness', 58, 62),
    ('anything but goodness?”', 63, 65),
    ("Islam doesn't teach us", 70, 73),
    ('to answer kindness with coldness', 74, 78),
    ('because they follow another faith.', 79, 83),
    ('Gratitude, and loyalty to goodness,', 84, 88),
    ('are part of good character.', 89, 93),
    ("Here's the hard part.", 94, 97),
    ('Some imagine that acknowledging', 98, 101),
    ("a non-Muslim's kindness", 102, 105),
    ('weakens their loyalty to Islam.', 106, 110),
    ('So they ignore his goodness,', 111, 115),
    ('and search for his faults.', 116, 120),
    ('Then religion stops being', 121, 124),
    ('a scale of justice.', 125, 128),
    ('It becomes a lens', 129, 132),
    ('that sees only faults.', 133, 136),
    ('So: not Muslim,', 137, 139),
    ('but kind to you?', 140, 143),
    ("Don't be cold.", 144, 146),
    ('Repay goodness with goodness.', 147, 150),
    ('Who was kind to you lately:', 151, 156),
    ('a neighbour, a colleague, or a friend?', 157, 163),
    ('Tell me below.', 164, 166),
    ("One Qur'anic word a day.", 167, 171),
    ("Follow for tomorrow's.", 172, 174),
]
VOICE_END_LINE = 39   # ep22: the end card starts with the follow line
PROMISE = True
MERGE = {"non-Muslim's": 2}
MAXG, KEEP_LONG = 0.27, {1: 0.27, 2: 0.4, 3: 0.4, 4: 0.35, 6: 0.4, 8: 0.35, 10: 0.35, 12: 0.4, 13: 0.4, 16: 0.45, 19: 0.4, 21: 0.7, 22: 0.4,
    25: 0.4, 27: 0.4, 29: 0.35, 31: 0.45, 34: 0.35, 35: 0.4, 37: 0.4, 38: 0.4}
PAD = {}
DROP = [(65, 70, 0.45)]   # ep22: spoken words 66–69 ('Goodness received. Goodness returned.') cut out: (last kept idx, next kept idx, gap kept)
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
