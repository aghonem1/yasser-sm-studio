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

# ep20 yahkumu — cues follow the beats in remotion/src/oneword/Ep20_Yahkumu.tsx (storyboard in its header)
# verse window (lines 4–7 = "The Qur'an says:" + 22:69, card on screen until the page glides at line 8): whooshes only, no music
def tick(g=1.0):
    tt = t_(0.12); return bp(rng.standard_normal(len(tt)), 2500, 7000) * np.exp(-tt * 70) * 0.5 * g
def swipe(g=1.0):   # a strike / cross being drawn
    return whoosh(0.3, up=False) * g
def thud(g=1.0):    # something red lands (ban ring)
    k_ = knock(1.2 * g); b_ = boom(0.45) * 0.5 * g; out = np.zeros(max(len(k_), len(b_))); out[:len(k_)] += k_; out[:len(b_)] += b_
    return out
def crack(g=1.0):   # wood / glass cracking: a burst of sharp clicks
    tt = t_(0.4); out = np.zeros(len(tt))
    for j, d in enumerate([0.0, 0.05, 0.09, 0.16, 0.22]):
        c = bp(rng.standard_normal(int(0.03 * SR)), 2000, 9000) * np.exp(-np.arange(int(0.03 * SR)) / SR * 120)
        place(out, c, d, 0.8 - 0.1 * j)
    return out * 0.7 * g
def rumble(d=0.9, g=1.0):   # the bridge falls
    tt = t_(d); n = lp(rng.standard_normal(len(tt)), 300) * np.exp(-tt * 2.5)
    return (n * 1.2 + boom(d) * 0.4) * g
def steps(n=3, gap=0.28, g=1.0):   # soft steps (a light moving)
    out = np.zeros(int((n * gap + 0.3) * SR))
    for j in range(n): place(out, knock(0.35), j * gap, 0.5 * g)
    return out
wt = word_t
# ep24 rasul — cues follow the beats in remotion/src/oneword/Ep24_Rasul.tsx (storyboard in its header)
# verse window (lines 3–5 = "God says:" + 17:15, card on screen until the page glides at line 6): whooshes only, no music
sfx = np.zeros(N); sfxv = np.zeros(N)   # sfxv: whooshes inside the verse window
tLand = wt(0, "first") + 0.1
place(sfx, boom(1.0), 0.0, 0.26); place(sfx, whoosh(2.0, up=True), 0.0, 0.13)                       # frame 0: the letter already in flight
place(sfx, shimmer(1.0), 0.95, 0.22)                                                                  # رَسُول arrives at 1.0 s
place(sfx, knock(0.6), tLand - 0.02, 0.22); place(sfx, chime(1318.5, 0.9), tLand + 0.05, 0.16)      # the letter lands, the house lights
place(sfx, chime(1975.5, 1.0), tLand + 0.45, 0.14)                                                    # then the scale lights
place(sfx, whoosh2(0.5), ST[1] - 0.15, 0.3); place(sfx, chime(1568, 1.0), wt(1, "rasūl") - 0.05, 0.18)   # the word rises, is said
place(sfx, shimmer(0.9), ST[2] - 0.05, 0.2)                                                           # "a messenger": the path glows
place(sfxv, whoosh2(0.5), ST[3] - 0.38, 0.3)                                                          # GOD SAYS
place(sfxv, whoosh2(0.5), ST[4] - 0.4, 0.26)                                                          # verse card 17:15
place(sfxv, whoosh2(0.5), ST[6] - 0.38, 0.3)                                                          # page glides on (end of the window)
place(sfx, knock(0.6), wt(7, "principle") - 0.2, 0.2); place(sfx, chime(1318.5, 1.0), wt(7, "justice"), 0.16)   # the big scale
place(sfx, whoosh(0.5, up=True), ST[8] - 0.2, 0.16)                                                   # it lifts out
place(sfx, knock(0.5), ST[8] - 0.05, 0.18); place(sfx, knock(0.5), wt(9, "clear") - 0.15, 0.18)      # RESPONSIBILITY, then CLEAR MESSAGE
place(sfx, tick(1.0), wt(9, "clear") + 0.15, 0.26); place(sfx, shimmer(0.9), wt(9, "communication"), 0.2)
place(sfx, whoosh2(0.5), ST[10] - 0.38, 0.32)                                                         # NEVER REACHED
place(sfx, whoosh(1.6, up=True), ST[10] + 0.1, 0.13)                                                  # the letter travels
place(sfx, whoosh(0.6, up=False), wt(11, "never") + 0.05, 0.22); place(sfx, thud(0.5), wt(11, "never") + 0.6, 0.16)   # it falls into the gap
place(sfx, swipe(1.0), wt(11, "reached") + 0.05, 0.26)                                                # the red ✗
for i in range(3): place(sfx, knock(0.45), ST[12] + 0.05 + 0.1 * i, 0.15)                             # three houses
for i, (li, wd) in enumerate(((12, "everyone"), (13, "same"), (13, "form"))):
    t0 = wt(li, wd) - 0.15 + 0.4; place(sfx, whoosh(0.4, up=False), t0 - 0.5, 0.12)
    if i == 0: place(sfx, chime(1568, 0.8), t0, 0.14)
    else: place(sfx, crack(0.6), t0 + 0.1, 0.18)                                                         # smudged / torn
place(sfx, whoosh2(0.5), ST[14] - 0.38, 0.32)                                                         # WAYS 1
place(sfx, knock(0.5), ST[14] + 0.25, 0.18); place(sfx, chime(1318.5, 0.9), wt(15, "honesty"), 0.15); place(sfx, shimmer(0.8), wt(15, "mercy"), 0.18)
place(sfx, knock(0.5), ST[16] + 0.05, 0.18)
for wd, li in (("anger", 16), ("injustice", 16), ("frightening", 17)): place(sfx, knock(0.7), wt(li, wd), 0.13)   # blots
place(sfx, whoosh2(0.5), ST[18] - 0.38, 0.32)                                                         # WAYS 2
place(sfx, knock(0.5), ST[18] + 0.2, 0.18); place(sfx, chime(1568, 0.9), wt(19, "understand"), 0.15)
place(sfx, knock(0.5), ST[20] + 0.05, 0.18); place(sfx, crack(1.0), wt(20, "incomplete") + 0.05, 0.24)   # the letter tears
place(sfx, whoosh2(0.5), ST[21] - 0.38, 0.32)                                                         # THE SAME MESSAGE?
for i in range(4): place(sfx, tick(0.8), ST[21] - 0.1 + 0.14 * i, 0.2)
place(sfx, swipe(1.0), wt(21, "same") + 0.05, 0.26)                                                   # = becomes ≠
place(sfx, whoosh2(0.5), ST[22] - 0.38, 0.32); place(sfx, boom(0.8), ST[22], 0.28)                  # THE TURN (light dims)
for i, f_ in enumerate((1046.5, 1318.5, 1568, 1760, 1975.5)): place(sfx, chime(f_, 0.6), wt(22, "fully") - 0.05 + 0.18 * i, 0.1)   # five hearts
place(sfx, knock(0.5), wt(23, "establishes") - 0.1, 0.18); place(sfx, whoosh(0.6, up=True), wt(23, "before") - 0.1, 0.16)
place(sfx, knock(0.5), wt(23, "account") - 0.25, 0.18); place(sfx, chime(1318.5, 0.8), wt(23, "account"), 0.13)
place(sfx, knock(0.5), ST[24] + 0.05, 0.18); place(sfx, whoosh(1.6, up=False), wt(24, "see"), 0.1)   # house, the magnifier sweeps
place(sfx, knock(0.5), wt(25, "rush") - 0.15, 0.16); place(sfx, knock(1.2), wt(25, "judge") + 0.1, 0.22)   # the gavel
place(sfx, thud(0.8), wt(25, "judge") + 0.2, 0.2); place(sfx, swipe(1.0), wt(25, "them") + 0.1, 0.24)   # ban ring, the line struck
place(sfx, whoosh2(0.45), ST[26] - 0.38, 0.32); place(sfx, chime(1318.5, 0.9), ST[26] - 0.05, 0.14)  # callback to frame 0
place(sfx, whoosh(2.4, up=True), ST[26] + 0.6, 0.12)                                                  # the letter travels again
place(sfx, knock(0.6), wt(28, "reached") + 0.08, 0.22); place(sfx, shimmer(1.0), wt(28, "reached") + 0.15, 0.28)   # it lands, the house lights
place(sfx, riser(0.8), VEND - 0.7, 0.4)
place(sfx, boom(1.4), VEND + 0.05, 0.5); place(sfx, shimmer(1.4), VEND + 0.08, 0.5)
sfx = reverb(sfx, 0.28)
VW = [(ST[3] - 0.3, ST[6] + 0.15)]
_m = np.ones(N)
for c0, c1 in VW: _m[int((c0 - 0.15) * SR):int(c1 * SR)] = 0.0
_k = int(0.15 * SR); _m = np.convolve(_m, np.ones(_k) / _k, mode="same")
for c0, c1 in VW: _m[int(c0 * SR):int(c1 * SR)] = 0.0
sfx = sfx * _m + reverb(sfxv, 0.2)   # only whooshes sound in the verse windows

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
while t < end_music - 0.1:
    ch = prog[bi % 4] if t < VEND - 0.2 else [50, 54, 57]   # resolve to D major at end card
    d = min(2 * bar, end_music - t)
    for n_ in ch: place(music, pad_note(midi(n_ + 12), d + 0.6), t, 1.0)
    place(music, sub(midi(ch[0] - 12), d), t, 1.0)
    # sparse pluck arpeggio (oud/harp-like), denser after the midpoint
    steps = [0, 2, 3, 5] if t < ST[14] else [0, 1, 2, 3, 4, 5, 6, 7]
    for s_ in steps:
        tt0 = t + s_ * beat
        if tt0 < end_music - 0.5:
            nn = ch[s_ % 3] + 24 + (12 if s_ in (5, 7) else 0)
            if ch == prog[3] and s_ == 3: nn = 46 + 24 + 12   # Bb over A: Hijaz b9 colour
            place(music, pluck(midi(nn)), tt0, 0.9)
    if t >= ST[3] - 0.3:   # pulse from the first answer onward
        for s_ in range(8):
            if t + s_ * beat < VEND - 0.3: place(music, softkick(), t + s_ * beat, 0.45 if s_ % 4 == 0 else 0.22)
    t += 2 * bar; bi += 1
music = reverb(music, 0.35)
d0, d1 = ST[24] - 0.3, ST[26] - 0.1   # ep24: the "rush to judge" beat
env = np.ones(len(music)); tt_ = np.arange(len(music)) / SR
env = np.where((tt_ > d0) & (tt_ < d1), 0.35, 1.0); env = np.convolve(env, np.ones(int(0.25 * SR)) / int(0.25 * SR), mode="same")
music *= env
def _wt(i, p):
    for w, s_, e_ in W[i]:
        if w.lower().strip(",.?'").startswith(p): return s_
    return ST[i]
# Qur'an rule: NO music while a verse is read (lines 3–5: intro + 17:15, card on screen until the glide)
VERSE = [(ST[3] - 0.3, ST[6] + 0.15)]
mask = np.ones(len(music))
for c0, c1 in VERSE: mask[int((c0 - 0.35) * SR):int(c1 * SR)] = 0.0
k = int(0.35 * SR); mask = np.convolve(mask, np.ones(k) / k, mode="same")
for c0, c1 in VERSE: mask[int(c0 * SR):int(c1 * SR)] = 0.0   # hard guarantee
music *= mask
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
