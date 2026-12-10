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

# Track B · B15 At-tahiyyatu lillah (phrases.json: tahiyyat) — cues follow remotion/src/trackb/B15_AtTahiyyatu.tsx (storyboard in its header).
# Not Qur'an: no VERSE window in this episode (VERSE = []).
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
sfx = np.zeros(N); sfw = np.zeros(N)
T = dict(alone0=wt(0, "alone"), still0=wt(0, "still"), not0=wt(0, "not"), salam0=wt(0, "salam"), every0=wt(0, "every"),
         sit=wt(1, "sit"), say=wt(1, "say"), greet=wt(2, "greetings"), prayers=wt(2, "prayers"), pure=wt(2, "pure"), belong=wt(2, "belong"),
         peace3=wt(3, "peace"), who=wt(3, "who"), message=wt(3, "message"), us=wt(4, "us"), allahs=wt(4, "allah"), servants4=wt(4, "servants"),
         reaches5=wt(5, "reaches"), heavens=wt(5, "heavens"), brought6=wt(6, "brought"), prayer7=wt(7, "prayer"), dont=wt(7, "don"),
         dua8=wt(8, "dua"), noise=wt(8, "noise"), fast=wt(8, "fast"), first=wt(9, "first"), servants9=wt(9, "servants"),
         greetQ=wt(10, "greeting"), salamQ=wt(10, "salam"), duaQ=wt(10, "dua"))
E1 = [W[1][8][1], W[1][9][1]]; E9 = [W[9][0][1], W[9][1][1]]
WALK0, WALK1 = ST[4] + 0.35, T["servants4"] + 0.05
def thud(g=1.0):
    tt = t_(0.4); f = 90 * np.exp(-tt * 20) + 50
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 12) + lp(rng.standard_normal(len(tt)), 900) * np.exp(-tt * 30) * 0.5) * 0.6 * g
def tickclock(d, rate=9, g=1.0):
    out = np.zeros(int(d * SR) + SR)
    for i in range(int(d * rate)): place(out, tick(0.9 if i % 2 else 1.2), i / rate, 1.0)
    return out * g
def chatter(d):
    n = bp(rng.standard_normal(int(d * SR)), 400, 2600); tt = t_(d)
    am = lp((rng.random(len(tt)) > 0.5).astype(float), 9) * 1.6
    return n * am * np.minimum(1, tt / 0.3) * np.minimum(1, (d - tt) / 0.3) * 0.12
# 0 "alone": head drops; the walls rise ("Still") and fall ("not"); the ring spreads ("salam"); the far servants pop and glow
place(sfx, rumble(0.7), T["still0"] - 0.3, 0.18); place(sfw, whoosh(0.5, up=True), T["still0"] - 0.25, 0.14)
place(sfw, whoosh(0.5, up=False), T["not0"] + 0.1, 0.18); place(sfx, thud(1.0), T["not0"] + 0.5, 0.3); place(sfx, thud(0.8), T["not0"] + 0.55, 0.26)
place(sfx, shimmer(1.6), T["salam0"] - 0.05, 0.26); place(sfw, whoosh2(1.0), T["salam0"] - 0.2, 0.12)
place(sfx, pop(0.9), T["every0"] - 0.1, 0.2); place(sfx, pop(1.0), T["every0"] + 0.02, 0.2); place(sfx, chime(1568.0, 1.2, 0.6), T["salam0"] + 0.7, 0.1)
# 1 down into sujud, up to sit; push-in; gold on "say"; the phrase word by word
place(sfw, whoosh(0.5, up=False), ST[1] - 0.35, 0.16); place(sfx, knock(0.6), ST[1] + 0.1, 0.14); place(sfw, whoosh(0.5, up=True), T["sit"] - 0.2, 0.16)
place(sfw, whoosh2(1.0), T["sit"] - 0.1, 0.12)
for i, e in enumerate(E1): place(sfx, pop(1.0 + 0.1 * i), e - 0.05, 0.22)
place(sfx, chime(1318.5, 1.4, 0.8), E1[1] + 0.25, 0.1)
# 2 three bubbles pop (greetings, prayers, pure words); they rise into the light on "belong"; the phrase glows
for i, w_ in enumerate(("greet", "prayers", "pure")): place(sfx, pop(1.0 + 0.12 * i), T[w_] - 0.15, 0.28)
place(sfx, riser(0.8), T["belong"] - 0.6, 0.16); place(sfw, whoosh(0.8, up=True), T["belong"] - 0.1, 0.2); place(sfx, shimmer(1.6), T["belong"] + 0.15, 0.28)
# 3 the camera turns to the horizon; the ribbon of light; the letter travels back into his hands
place(sfw, whoosh2(1.0), ST[3] - 0.15, 0.12); place(sfx, shimmer(1.4), T["peace3"] - 0.05, 0.2)
place(sfw, whoosh(1.1, up=False), T["who"] - 0.1, 0.14); place(sfx, page_flutter(0.6), T["message"] - 0.1, 0.24); place(sfx, chime(1174.7, 1.2, 0.7), T["message"] + 0.1, 0.1)
# 4 he stands, his heart glows on "us"; walks (footsteps below); servants pop up; he sits
place(sfw, whoosh(0.5, up=True), ST[4] - 0.15, 0.14); place(sfx, chime(1568.0, 1.0, 0.6), T["us"], 0.1)
for w_ in ("us", "allahs", "servants4"): place(sfx, pop(0.9), T[w_] - 0.1, 0.22)
place(sfw, whoosh(0.4, up=False), WALK1 + 0.05, 0.12)
# 5 BIG PULL-BACK, night: the row pops; the ring spreads along the road and into the sky
place(sfw, whoosh(1.2, up=True), ST[5] - 0.25, 0.26)
for j in range(5):
    for d in (0, 0.05): place(sfx, pop(0.8 + 0.08 * j), ST[5] - 0.3 + j * 0.1 + d, 0.08)
place(sfx, riser(0.9), ST[5] - 0.6, 0.14); place(sfx, shimmer(2.0), ST[5] + 0.05, 0.3); place(sfx, shimmer(1.6), T["heavens"] - 0.05, 0.18)
# 6 PUSH-IN: alone in the light; dawn and the servants slide back on "brought back"
place(sfw, whoosh(1.2, up=False), ST[6] - 0.1, 0.22); place(sfx, chime(1046.5, 2.0, 0.6), ST[6] + 0.3, 0.1)
place(sfw, whoosh2(0.8), T["brought6"] - 0.15, 0.14); place(sfx, shimmer(1.4), T["brought6"] + 0.1, 0.2)
# 7 the racing clock; he half-rises; the cross on "don't rush"; he settles back
place(sfx, pop(1.0), T["prayer7"] - 0.2, 0.26); place(sfx, tickclock(T["dont"] - T["prayer7"], 10), T["prayer7"], 0.22)
place(sfw, whoosh(0.4, up=True), T["prayer7"] - 0.1, 0.12)
place(sfx, tick(1.3), T["dont"], 0.3); place(sfx, tick(1.1), T["dont"] + 0.17, 0.28); place(sfw, whoosh(0.5, up=False), T["dont"] + 0.1, 0.14)
place(sfx, popdown(0.8), ST[8] - 0.3, 0.18)
# 8 hands open in dua, light; the world's noise rushes in on "noise"
place(sfx, shimmer(1.6), ST[8] - 0.05, 0.22); place(sfx, chime(1318.5, 1.6, 0.6), T["dua8"], 0.1)
place(sfw, whoosh(0.6, up=True), T["noise"] - 0.2, 0.22)
for n in range(4): place(sfx, pop(0.8 + 0.1 * n), T["noise"] - 0.1 + 0.12 * n, 0.2)
place(sfx, chatter(ST[9] - T["noise"] + 0.1), T["noise"], 0.5); place(sfx, tickclock(ST[9] - T["noise"], 7), T["noise"] + 0.1, 0.1)
# 9 the noise pops; the callback: the phrase word by word, climbs on "first"; the servants glow
for n in range(4): place(sfx, pop(1.3), ST[9] + 0.05 + 0.12 * n, 0.16)
for i, e in enumerate(E9): place(sfx, pop(1.0 + 0.1 * i), e - 0.05, 0.22)
place(sfx, riser(0.8), T["first"] - 0.7, 0.14); place(sfx, shimmer(1.6), T["first"] - 0.05, 0.26); place(sfx, chime(1568.0, 1.4, 0.7), T["servants9"], 0.12)
# 10–11 he stands; the three choices
place(sfw, whoosh(0.6, up=True), ST[10] - 0.1, 0.18)
for w_ in ("greetQ", "salamQ", "duaQ"): place(sfx, pop(1.1), T[w_] - 0.1, 0.42)
# end card; he sits back down; loop
place(sfx, riser(1.0), ST[12] - 1.0, 0.32); place(sfx, boom(1.4), ST[12] - 0.05, 0.38); place(sfx, shimmer(1.4), ST[12] - 0.02, 0.4)
place(sfw, whoosh(0.6, up=False), ST[12] + 0.2, 0.16)
tt0 = WALK0 + 0.08                                                                                # footsteps, synced to the planted-feet walk
while tt0 < WALK1 - 0.05: place(sfx, step(0.95), tt0, 0.3); tt0 += 0.16
place(sfw, whoosh(0.5, up=True), TOTAL - 0.6, 0.22)                                              # loop back to frame 1
# ---------------- music ----------------
BPM = 84; beat = 60 / BPM; bar = 4 * beat
# Hijaz-coloured progression in D: Dm | Bb | Gm | A(Hijaz V) repeated, final D
prog = [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]]
def saw(f, tt):
    return 2 * ((f * tt) % 1) - 1
def pad_note(f, d):
    tt = t_(d); s = np.zeros_like(tt)
    for det in (-0.08, 0.0, 0.07):
        s += saw(f * 2 ** (det / 12), tt)
    s = lp(s, 1400, 2)
    a = np.minimum(1, tt / 0.9); r = np.minimum(1, (d - tt) / 0.9); return s * a * r * 0.06
def pluck(f, d=1.6):
    n = int(SR / f); buf = rng.uniform(-1, 1, n); out = np.zeros(int(d * SR))
    for i in range(len(out)):
        out[i] = buf[i % n]; buf[i % n] = 0.996 * 0.5 * (buf[i % n] + buf[(i + 1) % n])
    return lp(out, 3500) * 0.22
def sub(f, d):
    tt = t_(d); return np.sin(2 * np.pi * f * tt) * np.minimum(1, tt / 0.3) * np.minimum(1, (d - tt) / 0.5) * 0.09
def softkick():
    tt = t_(0.5); f = 90 * np.exp(-tt * 18) + 45
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9) * 0.35
music = np.zeros(N)
t = 0.0; bi = 0
end_music = TOTAL
motif = [0, 3, 4, 7, 4, 3]  # relative scale steps feel: root, m3/aug2 colour
while t < end_music - 0.1 and os.environ.get("MUSIC", "hijaz") != "ambient":
    ch = prog[bi % 4] if t < VEND - 0.2 else [50, 54, 57]   # resolve to D major at end card
    d = min(2 * bar, end_music - t)
    for n_ in ch: place(music, pad_note(midi(n_ + 12), d + 0.6), t, 1.0)
    place(music, sub(midi(ch[0] - 12), d), t, 1.0)
    # sparse pluck arpeggio (oud/harp-like), denser after the midpoint
    steps = [0, 2, 3, 5] if t < ST[3] or t >= ST[11] - 0.5 else [0, 1, 2, 3, 4, 5, 6, 7]
    for s_ in steps:
        tt0 = t + s_ * beat
        if tt0 < end_music - 0.5:
            nn = ch[s_ % 3] + 24 + (12 if s_ in (5, 7) else 0)
            if ch == prog[3] and s_ == 3: nn = 46 + 24 + 12   # Bb over A: Hijaz b9 colour
            place(music, pluck(midi(nn)), tt0, 0.9)
    if ST[3] - 0.3 <= t < ST[11] - 0.5:   # gentle pulse while the five things compete; none in the prayer section
        for s_ in range(8):
            if t + s_ * beat < ST[11] - 0.5: place(music, softkick(), t + s_ * beat, 0.38 if s_ % 4 == 0 else 0.16)
    t += 2 * bar; bi += 1
music = reverb(music, 0.35)
d0, d1 = ST[8] - 0.3, ST[11] - 0.3   # the prayer section is quieter
env = np.ones(len(music)); tt_ = np.arange(len(music)) / SR
env = np.where((tt_ > d0) & (tt_ < d1), 0.35, 1.0); env = np.convolve(env, np.ones(int(0.25 * SR)) / int(0.25 * SR), mode="same")
music *= env
# Track B music v2 (scripts/trackb_music.py): MUSIC=ambient (default from B02) replaces the Hijaz pluck/pulse score
if os.environ.get("MUSIC", "hijaz") == "ambient":
    import sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
    from trackb_music import ambient
    music = ambient(TOTAL, [(0, "dawn"), (T["still0"] - 0.1, "dusk"), (T["salam0"] - 0.1, "gold"), (ST[1] - 0.1, "dawn"), (T["say"] - 0.1, "gold"), (ST[3] - 0.1, "dawn"),
                            (ST[4] - 0.1, "gold"), (ST[5] - 0.2, "night"), (T["brought6"] - 0.2, "dawn"), (ST[7] - 0.1, "dusk"), (ST[8] - 0.1, "gold"), (T["noise"] - 0.2, "dusk"),
                            (ST[9] - 0.1, "gold"), (ST[10] - 0.1, "dawn")], SR)   # = the picture's moodAt track
    music = np.concatenate([music, np.zeros(max(0, N - len(music)))])[:N]
    end_music = TOTAL
def _wt(i, p):
    for w, s_, e_ in W[i]:
        if w.lower().strip(",.?'").startswith(p): return s_
    return ST[i]
# Qur'an rule: no verse is read in this episode (the phrase is the opening of the tashahhud from trackb/phrases.json)
VERSE = []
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
