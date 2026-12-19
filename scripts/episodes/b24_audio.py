import os
import numpy as np, soundfile as sf, json
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000
TL = json.load(open(os.environ["EP_DIR"] + "/timeline.json"))
LN = TL["lines"]
ST = [l["start"] for l in LN]; W = [l["words"] for l in LN]
VEND, TOTAL = TL["voice_end"], TL["total"]
N = int(TOTAL * SR) + SR
rng = np.random.default_rng(3)
def t_(d): return np.arange(int(d * SR)) / SR
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def place(buf, x, t, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(x));
    if i < 0: x = x[-i:]; i = 0
    buf[i:j] += g * x[:j - i]
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def word_t(line, word):
    for w, s, e in W[line]:
        if w.lower().strip(",.?'“”:").startswith(word): return s
    raise KeyError((line, word))

# synthetic reverb IR
def ir(dur=2.4, damp=3000):
    tt = t_(dur); n = rng.standard_normal(len(tt)) * np.exp(-tt * 3.2)
    n = lp(n, damp); n[:int(0.01 * SR)] *= np.linspace(0, 1, int(0.01 * SR))
    return n / np.sqrt((n ** 2).sum())
IR = ir()
def reverb(x, wet=0.3):
    y = fftconvolve(x, IR)[:len(x)]
    return (1 - wet) * x + wet * y * 3

# ---------------- SFX ----------------
def boom(d=1.6):
    tt = t_(d); f = 62 * np.exp(-tt * 1.4) + 34
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-tt * 3.0)
    click = lp(rng.standard_normal(len(tt)), 2500) * np.exp(-tt * 40) * 0.35
    return (s + click) * 0.9
def whoosh(d=0.6, up=True):
    tt = t_(d); n = rng.standard_normal(len(tt))
    env = np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 2
    out = np.zeros_like(n); seg = 512
    for k in range(0, len(n), seg):
        frac = k / len(n); fc = (500 + 3500 * frac) if up else (4000 - 3500 * frac)
        out[k:k + seg] = bp(n[k:k + seg + 0], max(150, fc * 0.6), min(20000, fc * 1.6))[:len(n[k:k + seg])]
    out = lp(hp(n, 300), 6000) * 0.0 + out
    return out * env * 0.5
def whoosh2(d=0.55):
    # smoother: filtered noise with moving band via STFT-free approach (two crossfaded bands)
    tt = t_(d); n = rng.standard_normal(len(tt))
    lo = bp(n, 300, 1400); hi = bp(n, 1800, 7000)
    x = tt / d; env = np.sin(np.pi * x) ** 2
    return (lo * (1 - x) + hi * x) * env * 0.55
def chime(f0=1318.5, d=2.2, g=1.0):
    tt = t_(d); s = np.zeros_like(tt)
    for k, (r, a, dec) in enumerate([(1, 1, 2.2), (2.76, 0.45, 3.5), (5.4, 0.25, 5), (8.9, 0.12, 7)]):
        s += a * np.sin(2 * np.pi * f0 * r * tt + k) * np.exp(-tt * dec)
    s *= np.minimum(1, tt / 0.004)
    return s * 0.28 * g
def shimmer(d=1.4):
    out = np.zeros(int(d * SR))
    for k, n in enumerate([86, 90, 93, 98]):
        c = chime(midi(n), d - k * 0.06, 0.55); place(out, c, k * 0.06)
    return out
def page_flutter(d=0.7):
    tt = t_(d); n = bp(rng.standard_normal(len(tt)), 1500, 8000)
    am = (np.sin(2 * np.pi * 18 * tt) > 0.2).astype(float); am = lp(am, 60)
    env = np.sin(np.pi * tt / d) ** 1.5
    return n * am * env * 0.25
def riser(d=1.8):
    tt = t_(d); n = rng.standard_normal(len(tt)); x = tt / d
    y = bp(n, 800, 6000) * x ** 2.2 * 0.35
    f = 220 + 660 * x ** 2; tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * x ** 2 * 0.08
    return y + tone
def ring_clink():
    return chime(2093, 1.6, 0.8) + chime(2637, 1.6, 0.5)



def knock(g=1.0):
    tt = t_(0.35); f = 120 * np.exp(-tt * 25) + 70
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 18)
    clk = bp(rng.standard_normal(len(tt)), 1500, 5000) * np.exp(-tt * 90) * 0.4
    return (body + clk) * 0.6 * g

def tick(g=1.0):
    tt = t_(0.12); return bp(rng.standard_normal(len(tt)), 2500, 7000) * np.exp(-tt * 70) * 0.5 * g
def pop(g=1.0):
    tt = t_(0.18); f = 900 * np.exp(-tt * 30) + 300
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 28) * 0.35 * g
def rumble(d=1.8):
    tt = t_(d); n = lp(rng.standard_normal(len(tt)), 160) * 2.5
    return n * np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 1.5 * 0.5
def step(g=1.0):
    tt = t_(0.09); f = 140 * np.exp(-tt * 40) + 60
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 45) + lp(rng.standard_normal(len(tt)), 1800) * np.exp(-tt * 60) * 0.3) * 0.5 * g
def wind(d):
    n = bp(rng.standard_normal(int(d * SR)), 300, 1400); tt = t_(d)
    return n * (0.6 + 0.4 * np.sin(2 * np.pi * 0.35 * tt)) * np.minimum(1, tt / 0.5) * np.minimum(1, (d - tt) / 0.6) * 0.16
def wt(i, p):
    for w, s_, e_ in W[i]:
        if w.lower().replace("\u00a0", " ").strip(",.?'’“”:").startswith(p): return s_
    raise KeyError((i, p))
def rainnoise(d):
    n = bp(rng.standard_normal(int(d * SR)), 1200, 7000); tt = t_(d)
    drops = (rng.random(len(tt)) > 0.9993).astype(float); drops = bp(drops, 2000, 6000) * 6
    return (n * 0.12 + drops) * np.minimum(1, tt / 0.25) * np.minimum(1, (d - tt) / 0.35)
def popdown(g=1.0):
    tt = t_(0.3); f = 700 * np.exp(-tt * 9) + 160
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 14) * 0.35 * g
def inout(x): x = min(1, max(0, x)); return 4 * x ** 3 if x < 0.5 else 1 - (-2 * x + 2) ** 3 / 2
def clink(g=1.0):
    return chime(2349 * (1 + 0.15 * rng.random()), 0.35, 0.7) * g
def rattle(d=0.6, n=8, g=1.0):
    out = np.zeros(int((d + 0.4) * SR))
    for i in range(n): place(out, clink(0.6 + 0.4 * rng.random()), d * i / n + 0.03 * rng.random(), 1.0)
    return out * g
def thud(g=1.0):
    tt = t_(0.4); f = 90 * np.exp(-tt * 20) + 50
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 12) + lp(rng.standard_normal(len(tt)), 900) * np.exp(-tt * 30) * 0.5) * 0.6 * g
sfx = np.zeros(N); sfw = np.zeros(N)
# Track B · B24 Iyyaka na'budu between two prayers (My Prayer Ch.11 p.56) — cues follow remotion/src/trackb/B24_IyyakaPromise.tsx.
T = dict(word0=wt(0, "word"), noon0=wt(0, "noon"), prayer0=W[0][7][1],
         mat2=wt(2, "mat"), all2=wt(2, "all"), stay3=wt(3, "stay"), heart3=wt(3, "heart"),
         prov4=wt(4, "provision"), spent4=wt(4, "spent"), two4=wt(4, "two"), prayers4=wt(4, "prayers"),
         promise5=wt(5, "promise"), remember5=wt(5, "remember"),
         changed6=wt(6, "changed"), dont6=wt(6, "don"), despair6=wt(6, "despair"),
         where7=wt(7, "where"), break7=wt(7, "break"), said7=wt(7, "said"), did7=W[7][13][1],
         say8=wt(8, "say"), mean8=wt(8, "mean"), promise9=wt(9, "promise"), noon9=wt(9, "noon"), word10=wt(10, "word"))
HALF = 194.0
def steps_on(xf, t0, t1, off=97.0, g=0.28):
    last = xf(t0); acc = HALF - off; tt = t0
    while tt < t1:
        tt += 1 / 240; x = xf(tt); acc += abs(x - last); last = x
        if acc >= HALF: acc -= HALF; place(sfx, step(0.9 + 0.1 * rng.random()), tt, g)
def eased(t0, t1, x0, x1): return lambda tt: x0 + (x1 - x0) * inout((tt - t0) / (t1 - t0))
# the walks (same curves as the picture): frame 0 → his spot; back to the mat; the loop walk to the frame-0 position
V0 = 150 / 1.75
def walk0x(tt):
    u = min(1, max(0, (tt + 0.6) / 1.75)); p = u * 1.1 if u < 0.5 else 0.55 + 0.45 * (1 - (1 - (u - 0.5) / 0.5) ** 2)
    return (150 - V0 * 0.6) + (300 - (150 - V0 * 0.6)) * p
LOOPX = walk0x(0.0)
def walk11x(tt):
    u = min(1, max(0, (tt - (ST[11] + 0.1)) / (TOTAL - ST[11] - 0.1))); q = 2 * u * u if u < 0.25 else 0.125 + (u - 0.25) * (0.875 / 0.75)
    return -450 + (LOOPX + 450) * q
W8 = (ST[8] - 0.05, T["say8"] - 0.25)
steps_on(walk0x, 0.0, 1.15, off=150, g=0.22)
steps_on(eased(W8[0], W8[1], 300, -450), W8[0], W8[1])
steps_on(walk11x, ST[11] + 0.1, TOTAL, g=0.24)
# 0 noon: the hand out, the thread grows; the sun swells; the prayer bubble pops
place(sfw, whoosh(0.5, up=True), T["word0"] - 0.35, 0.07); place(sfx, chime(1318.5, 1.4, 0.5), T["word0"] + 0.05, 0.08)
place(sfx, shimmer(1.2), T["noon0"] - 0.05, 0.1); place(sfx, pop(1.1), T["prayer0"] - 0.15, 0.2)
# 1 push-in on the verse (verse window: whooshes only)
place(sfw, whoosh2(1.2), ST[1] - 0.3, 0.1)
# 2 out and left to the mat: the ghost, the clock, the cross
place(sfw, whoosh(1.2, up=False), ST[2] - 0.2, 0.14); place(sfx, pop(1.0), T["mat2"] - 0.1, 0.18)
for j in range(4): place(sfx, tick(0.8), T["mat2"] + 0.1 + j * 0.22, 0.12)
place(sfx, tick(1.3), T["all2"] - 0.05, 0.26); place(sfx, tick(1.1), T["all2"] + 0.12, 0.22)
# 3 the light travels from the mat into his chest; the heart lights
place(sfw, whoosh(0.9, up=True), T["stay3"] - 0.3, 0.1); place(sfx, chime(1568.0, 1.4, 0.6), T["heart3"], 0.1)
# 4 the sack drops; BIG PULL-BACK; the next mat rises; the road glows mat to mat
place(sfw, whoosh(0.4, up=False), T["prov4"] - 0.3, 0.08); place(sfx, thud(0.8), T["prov4"] + 0.05, 0.2)
place(sfw, whoosh(1.5, up=False), T["spent4"] - 0.4, 0.18); place(sfx, pop(0.9), T["two4"] - 0.2, 0.16)
for j in range(4): place(sfx, chime(1046.5 * 2 ** (j * 2 / 12), 1.0, 0.5), T["spent4"] + j * 0.28, 0.06)
# 5 back in; the thread re-forms; the bubble (then the verse in English: whooshes only)
place(sfw, whoosh(1.0, up=True), ST[5] - 0.2, 0.12); place(sfx, chime(1318.5, 1.2, 0.5), T["promise5"], 0.08)
place(sfx, pop(1.1), T["remember5"] - 0.15, 0.2)
# 6 dusk: the thread sags; he droops; the light in his chest
place(sfx, popdown(0.9), T["changed6"] - 0.1, 0.18); place(sfx, rumble(0.9), T["changed6"] + 0.1, 0.1)
place(sfx, chime(1174.7, 1.4, 0.5), T["despair6"], 0.08)
# 7 said and did pop; the chain breaks and its links drop
place(sfx, pop(1.0), T["where7"] - 0.4, 0.18); place(sfx, pop(1.15), T["where7"] - 0.2, 0.18)
place(sfx, rattle(0.7, 9, 1.0), T["break7"] - 0.05, 0.22); place(sfx, thud(0.5), T["break7"] + 0.6, 0.12)
place(sfx, tick(1.0), T["said7"] - 0.1, 0.14); place(sfx, tick(1.1), T["did7"] - 0.1, 0.14)
# 8 night: he walks back to the mat; the ring; the heart
place(sfw, whoosh(0.9, up=False), ST[8] - 0.3, 0.12); place(sfx, chime(1046.5, 1.6, 0.5), T["say8"], 0.08); place(sfx, chime(1568.0, 1.2, 0.5), T["mean8"], 0.06)
# 9 push-in #2 (verse window); out along the thread; it glows end to end
place(sfw, whoosh2(1.2), ST[9] - 0.3, 0.1); place(sfw, whoosh(1.3, up=False), T["promise9"] - 0.3, 0.14); place(sfx, shimmer(1.4), T["noon9"] - 0.05, 0.14)
# 10 the last line; the thread pulls taut; both hearts light
place(sfw, whoosh(0.9, up=True), ST[10] - 0.1, 0.12); place(sfx, shimmer(1.6), T["word10"] - 0.05, 0.18)
# 11 he walks back toward A (the loop)
place(sfx, chime(1046.5, 2.0, 0.6), ST[11] + 0.3, 0.1)
# ---------------- music: Track B music v2 (scripts/trackb_music.py), MUSIC=ambient ----------------
assert os.environ.get("MUSIC") == "ambient", "run with MUSIC=ambient"
import sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from trackb_music import ambient
music = ambient(TOTAL, [(0, "gold"), (ST[1] - 0.1, "dawn"), (ST[4] - 0.1, "gold"), (ST[6] - 0.1, "dusk"), (ST[8] - 0.1, "night"),
                        (ST[9] - 0.1, "gold"), (ST[10] - 0.1, "dawn"), (ST[11] + 0.4, "gold")], SR)   # = the picture's moodAt track
music = np.concatenate([music, np.zeros(max(0, N - len(music)))])[:N]
end_music = TOTAL
def _wt(i, p):
    for w, s_, e_ in W[i]:
        if w.lower().strip(",.?'").startswith(p): return s_
    return ST[i]
# Qur'an rule (RUNBOOK §7, QA.md §4): no music under 1:5 — line 1 (the verse and its English), "You alone we worship" in line 5, the verse in line 9
VERSE = [(W[1][0][1] - 0.12, W[1][-1][2] + 0.15), (W[5][6][1] - 0.12, W[5][9][2] + 0.15), (W[9][0][1] - 0.12, W[9][1][2] + 0.15)]
mask = np.ones(len(music))
for c0, c1 in VERSE: mask[int((c0 - 0.35) * SR):int(c1 * SR)] = 0.0
k = int(0.35 * SR); mask = np.convolve(mask, np.ones(k) / k, mode="same")
for c0, c1 in VERSE: mask[int(c0 * SR):int(c1 * SR)] = 0.0   # hard guarantee
music *= mask
sfx = reverb(sfx, 0.28); sfw = reverb(sfw, 0.2)
smask = np.ones(len(sfx))
for c0, c1 in VERSE:
    smask[int((c0 - 0.05) * SR):int((c1 + 0.05) * SR)] = 0.0
    r0 = int((c0 - 0.11) * SR); smask[r0:int((c0 - 0.05) * SR)] = np.minimum(smask[r0:int((c0 - 0.05) * SR)], np.linspace(1, 0, int((c0 - 0.05) * SR) - r0))
sfx = sfx * smask + sfw
# fades
fi = int(0.02 * SR); music[:fi] *= np.linspace(0, 1, fi)
fe = int(end_music * SR); fo = int(0.5 * SR); music[fe - fo:fe] *= np.linspace(1, 0, fo); music[fe:] = 0
music = music[:int(TOTAL * SR)]; sfx = sfx[:int(TOTAL * SR)]
for name, x in (("music", music), ("sfx", sfx)):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.7
    sf.write(f"{os.environ['EP_DIR']}/{name}.wav", np.stack([x, x], 1).astype(np.float32), SR, subtype="FLOAT")
print("ok", TOTAL)

# verify the Qur'an rule on the file as written
m, _ = sf.read(f"{os.environ['EP_DIR']}/music.wav")
for c0, c1 in VERSE:
    seg = m[int(c0 * SR):int(c1 * SR)]
    print(f"verse window {c0:.2f}-{c1:.2f}: music peak {20*np.log10(np.abs(seg).max()+1e-12):.1f} dB")
open(f"{os.environ['EP_DIR']}/verse_windows.json", "w").write(json.dumps(VERSE))

s_, _ = sf.read(f"{os.environ['EP_DIR']}/sfx.wav")
for c0, c1 in VERSE:
    seg = s_[int(c0 * SR):int(c1 * SR)]
    print(f"verse window {c0:.2f}-{c1:.2f}: sfx peak {20*np.log10(np.abs(seg).max()+1e-12):.1f} dB (whooshes only)")
