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
# Track B · B22 Allahu Akbar between the rak'ahs (My Prayer Ch.9 p.48) — cues follow remotion/src/trackb/B22_TakbirNextRakah.tsx.
# No verse is read. The music drops out under each spoken takbir (dhikr windows, QA.md §4); whooshes only there.
T = dict(copy0=wt(0, "copy"), isnt0=wt(0, "isn"), rise1=wt(1, "rise"), allahu1=wt(1, "allahu"), comes1=wt(1, "comes"),
         stand2=wt(2, "standing"), fat2=wt(2, "al-fatihah"), bow2=wt(2, "bowing"), pros2=wt(2, "prostration"),
         words3=wt(3, "words"), need3=wt(3, "need"), praise3=wt(3, "praise"), mercy3=wt(3, "mercy"), guid3=wt(3, "guidance"), ended3=wt(3, "hasn"),
         lean4=wt(4, "leaning"), road5=wt(5, "road"), depth5=wt(5, "depth"),
         changed6=wt(6, "changed"), verse6=wt(6, "verse"), knocks6=wt(6, "knocks"), another6=wt(6, "another"),
         thoughts7=wt(7, "thoughts"), allahu7=wt(7, "allahu"), way7=wt(7, "way"),
         wait8=wt(8, "wait"), focus8=wt(8, "focus"), breaks8=wt(8, "breaks"),
         allahu9=wt(9, "allahu"), back9=wt(9, "back"), found9=wt(9, "foundation"),
         wander10=wt(10, "wander"), return10=wt(10, "return"), worship10=wt(10, "worship"))
HOOKW = 3.2; MAT = 420; FINALV = 2 * MAT / HOOKW; EDGE = -388; TURN11 = TOTAL - 388 / FINALV
HALF = 194.0
def steps_on(xf, t0, t1, off=97.0, g=0.28):
    last = xf(t0); acc = HALF - off; tt = t0
    while tt < t1:
        tt += 1 / 240; x = xf(tt); acc += abs(x - last); last = x
        if acc >= HALF: acc -= HALF; place(sfx, step(0.9 + 0.1 * rng.random()), tt, g)
def eased(t0, t1, x0, x1): return lambda tt: x0 + (x1 - x0) * inout((tt - t0) / (t1 - t0))
steps_on(lambda tt: MAT * (1 - (1 - min(1, tt / HOOKW)) ** 2), 0.0, HOOKW, off=97.0)
steps_on(eased(ST[11] + 0.05, TOTAL - 2.0, MAT, EDGE), ST[11] + 0.05, TOTAL - 2.0)
steps_on(lambda tt: EDGE + (tt - TURN11) * FINALV, TURN11, TOTAL + 0.01)
# 0 he walks onto the mat; the copy fades in on "copy"; struck on "isn't" and sinks
place(sfw, whoosh(0.5, up=True), 0.02, 0.08)
place(sfx, chime(1046.5, 1.0, 0.45), T["copy0"] - 0.2, 0.06)
place(sfx, tick(1.3), T["isnt0"] - 0.05, 0.28); place(sfx, tick(1.1), T["isnt0"] + 0.12, 0.24)
place(sfw, whoosh(0.5, up=False), T["isnt0"] + 0.3, 0.1)
# 1 push-in; takbir (dhikr window: whooshes only); the arrow loops round on "comes back"
place(sfw, whoosh2(1.2), ST[1] - 0.3, 0.12)
place(sfx, chime(1318.5, 1.2, 0.5), T["comes1"] - 0.05, 0.08); place(sfw, whoosh(0.5, up=True), T["comes1"] - 0.1, 0.08)
# 2 the rak'ah: a soft cue per posture
place(sfx, pop(0.8), T["stand2"] - 0.05, 0.1); place(sfx, shimmer(1.2), T["fat2"], 0.12)
place(sfw, whoosh(0.5, up=False), T["bow2"] - 0.25, 0.1); place(sfw, whoosh(0.6, up=False), T["pros2"] - 0.3, 0.1)
place(sfx, thud(0.6), T["pros2"] + 0.65, 0.12)
# 3 dawn; he rises; praise waves, the heart, the compass; all glow on "hasn't ended"
place(sfw, whoosh(0.6, up=True), T["words3"] - 0.3, 0.1)
place(sfx, chime(1174.7, 1.2, 0.5), T["praise3"], 0.07); place(sfx, pop(1.1), T["mercy3"] - 0.15, 0.2)
place(sfx, pop(1.25), T["guid3"] - 0.15, 0.2); place(sfx, tick(1.0), T["guid3"] + 0.3, 0.12); place(sfx, tick(1.0), T["guid3"] + 0.55, 0.1)
place(sfx, shimmer(1.4), T["ended3"] - 0.05, 0.16)
# 4 drops of light into his hands, one after another
for j in range(6): place(sfx, chime(1568.0 * (1 + 0.04 * (j % 3)), 0.9, 0.5), T["lean4"] - 0.1 + j * 0.55 + 0.5, 0.06)
# 5 BIG PULL-BACK; the lamps light one by one; the mosque glows on "depth"
place(sfw, whoosh(1.6, up=False), ST[5] - 0.1, 0.22)
for j in range(4): place(sfx, chime(1046.5 * 2 ** (j * 2 / 12), 1.0, 0.5), T["road5"] - 0.4 + j * 0.28, 0.07)
place(sfx, shimmer(1.6), T["depth5"] - 0.05, 0.18)
# 6 dusk; push back in; the cloud on "changed"; the knock; the ring on "another place"
place(sfw, whoosh(1.0, up=True), ST[6] - 0.1, 0.12); place(sfx, rumble(0.7), T["changed6"] - 0.1, 0.18)
place(sfx, pop(1.0), T["verse6"] - 0.2, 0.16); place(sfw, whoosh(0.4, up=True), T["knocks6"] - 0.35, 0.1)
place(sfx, knock(1.0), T["knocks6"] + 0.05, 0.35); place(sfx, knock(0.9), T["knocks6"] + 0.25, 0.28)
place(sfx, chime(1318.5, 1.4, 0.6), T["another6"], 0.08)
# 7 night; thoughts slip in (pops); the takbir (dhikr window: whooshes only); the arrow back
place(sfw, whoosh(0.9, up=False), ST[7] - 0.3, 0.12)
for j in range(3): place(sfx, pop(0.9 + 0.1 * j), T["thoughts7"] - 0.15 + j * 0.25, 0.18)
place(sfw, whoosh(0.5, up=True), T["way7"] - 0.15, 0.12); place(sfx, chime(1174.7, 1.2, 0.5), T["way7"] + 0.3, 0.08)
# 8 the clock; the chain lays in on "focus"; it snaps on "breaks"
place(sfx, pop(1.2), T["wait8"] - 0.15, 0.2); place(sfx, tick(1.0), T["wait8"] + 0.3, 0.12); place(sfx, tick(1.0), T["wait8"] + 0.55, 0.1)
place(sfx, rattle(0.4, 5, 0.5), T["focus8"] - 0.25, 0.18)
place(sfx, tick(1.4), T["breaks8"] - 0.05, 0.3); place(sfx, rattle(0.6, 8, 0.7), T["breaks8"] + 0.1, 0.3); place(sfx, thud(0.8), T["breaks8"] + 0.7, 0.2)
# 9 PUSH-IN #2; takbir (dhikr window); the golden thread on "Back"; the foundation glows
place(sfw, whoosh2(1.2), ST[9] - 0.25, 0.12)
place(sfx, shimmer(1.6), T["back9"] - 0.05, 0.2); place(sfx, chime(1046.5, 1.8, 0.6), T["found9"], 0.1)
# 10 dawn; the last line; the heart wanders out and returns; glows on "worship"
place(sfw, whoosh(0.9, up=True), ST[10] - 0.1, 0.12)
place(sfw, whoosh(0.5, up=False), T["wander10"] - 0.1, 0.08); place(sfw, whoosh(0.45, up=True), T["return10"] - 0.1, 0.1)
place(sfx, shimmer(1.6), T["worship10"] - 0.05, 0.2)
# 11 he walks back, turns, walks right; loop
place(sfx, chime(1046.5, 2.0, 0.6), ST[11] + 0.3, 0.1)
place(sfw, whoosh(0.5, up=True), TOTAL - 0.6, 0.14)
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
    steps = [0, 2, 3, 5] if t < ST[3] or t >= ST[9] - 0.5 else [0, 1, 2, 3, 4, 5, 6, 7]
    for s_ in steps:
        tt0 = t + s_ * beat
        if tt0 < end_music - 0.5:
            nn = ch[s_ % 3] + 24 + (12 if s_ in (5, 7) else 0)
            if ch == prog[3] and s_ == 3: nn = 46 + 24 + 12   # Bb over A: Hijaz b9 colour
            place(music, pluck(midi(nn)), tt0, 0.9)
    if ST[3] - 0.3 <= t < ST[9] - 0.5:   # gentle pulse while the five things compete; none in the prayer section
        for s_ in range(8):
            if t + s_ * beat < ST[9] - 0.5: place(music, softkick(), t + s_ * beat, 0.38 if s_ % 4 == 0 else 0.16)
    t += 2 * bar; bi += 1
music = reverb(music, 0.35)
d0, d1 = ST[4] - 0.3, ST[6] - 0.3   # (hijaz score only) the night section is quieter
env = np.ones(len(music)); tt_ = np.arange(len(music)) / SR
env = np.where((tt_ > d0) & (tt_ < d1), 0.35, 1.0); env = np.convolve(env, np.ones(int(0.25 * SR)) / int(0.25 * SR), mode="same")
music *= env
# Track B music v2 (scripts/trackb_music.py): MUSIC=ambient (default from B02) replaces the Hijaz pluck/pulse score
if os.environ.get("MUSIC", "hijaz") == "ambient":
    import sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
    from trackb_music import ambient
    music = ambient(TOTAL, [(0, "dawn"), (ST[1] - 0.1, "gold"), (ST[3] - 0.1, "dawn"), (ST[5] - 0.1, "gold"), (ST[6] - 0.1, "dusk"),
                            (ST[7] - 0.1, "night"), (T["allahu7"] - 0.1, "dawn"), (ST[9] - 0.1, "gold"), (ST[10] - 0.1, "dawn")], SR)   # = the picture's moodAt track
    music = np.concatenate([music, np.zeros(max(0, N - len(music)))])[:N]
    end_music = TOTAL
def _wt(i, p):
    for w, s_, e_ in W[i]:
        if w.lower().strip(",.?'").startswith(p): return s_
    return ST[i]
# Dhikr rule (QA.md §4): no verse is read in B22; the music is silent under each spoken اللهُ أَكْبَرُ (whooshes only there)
VERSE = [(W[1][3][1] - 0.12, W[1][4][2] + 0.15), (W[7][9][1] - 0.12, W[7][10][2] + 0.15), (W[9][0][1] - 0.12, W[9][1][2] + 0.15)]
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
    print(f"takbir window {c0:.2f}-{c1:.2f}: music peak {20*np.log10(np.abs(seg).max()+1e-12):.1f} dB")
open(f"{os.environ['EP_DIR']}/verse_windows.json", "w").write(json.dumps(VERSE))

s_, _ = sf.read(f"{os.environ['EP_DIR']}/sfx.wav")
for c0, c1 in VERSE:
    seg = s_[int(c0 * SR):int(c1 * SR)]
    print(f"takbir window {c0:.2f}-{c1:.2f}: sfx peak {20*np.log10(np.abs(seg).max()+1e-12):.1f} dB (whooshes only)")
