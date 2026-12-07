import os
import json, os, numpy as np
D = os.environ["EP_DIR"]
SP = json.load(open(f"{D}/spoken.json"))
# (display text, first spoken idx, last spoken idx); tokens consume 1 spoken word unless listed in MERGE
LINES = [   # ep20 yahkumu (the last two lines are the follow line, spoken over the end card)
    ('Who settles your religious arguments?', 0, 4),
    ('Not you. God.', 5, 7),
    ('One word: yaḥkumu.', 8, 10),
    ('He judges.', 11, 12),
    ("The Qur'an says:", 13, 15),
    ('“God will judge between you', 16, 20),
    ('on the Day of Resurrection', 21, 25),
    ('concerning the matters over which you differed.”', 26, 32),
    ('Differences exist in this world.', 33, 37),
    ('Their final judgement belongs to God in the next.', 38, 46),
    ("A just judge doesn't decide", 47, 51),
    ('without the facts, the parties and the evidence.', 52, 59),
    ("God's judgement needs far more:", 60, 64),
    ('everything spoken and hidden,', 65, 68),
    ('every intention, every limitation.', 69, 72),
    ('Only God has that knowledge.', 73, 77),
    ("Here's the hard part.", 78, 81),
    ('Saying, “This is what I believe to be true,”', 82, 90),
    ('is a statement of faith.', 91, 95),
    ('Telling someone, “I know your final destiny,”', 96, 102),
    ('is a claim to knowledge that belongs to God.', 103, 111),
    ('Claim that judgement for yourself,', 112, 116),
    ('and you risk wronging others.', 117, 121),
    ('You can disagree strongly,', 122, 125),
    ('and still remain just.', 126, 129),
    ('So, who settles your religious arguments?', 130, 135),
    ('Not you. God.', 136, 138),
    ('Which do you hear more often:', 139, 144),
    ('“This is what I believe,”', 145, 149),
    ('or “I know your destiny”?', 150, 154),
    ('Tell me below.', 155, 157),
    ("One Qur'anic word a day.", 158, 162),
    ("Follow for tomorrow's.", 163, 165),
]
VOICE_END_LINE = 31   # ep20: the end card starts with the follow line
PROMISE = True
MERGE = {}
MAXG, KEEP_LONG = 0.3, {0: 0.4, 1: 0.45, 3: 0.4, 4: 0.35, 7: 0.45, 9: 0.4, 11: 0.35, 14: 0.4, 15: 0.45, 16: 0.4, 18: 0.4, 20: 0.45, 22: 0.4, 24: 0.5, 25: 0.35, 26: 0.45, 29: 0.4, 30: 0.4}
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
