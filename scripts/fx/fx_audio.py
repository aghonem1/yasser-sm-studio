"""Sound for the format test reels: voice placed per spec, ambient-v2 bed, SFX cues; music + SFX silent in verse/dhikr windows.
usage: python3 scripts/fx/fx_audio.py fx1   (voice from /home/claude/fx/<slug>/src.wav) -> then EP_DIR=<dir> bash scripts/mix_b.sh"""
import os, sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
SR = 48000; rng = np.random.default_rng(3)
src = open(os.path.join(ROOT, "scripts/episodes/b16_audio.py")).read().split("\n")
ns = dict(np=np, sf=sf, butter=butter, sosfilt=sosfilt, fftconvolve=fftconvolve, SR=SR, rng=rng, os=os, json=json)
exec("\n".join(src[10:123]), ns)                     # the SFX library (t_, lp, hp, place, chime, knock, whoosh, ...)
g = ns; place = g["place"]
sys.path.insert(0, os.path.join(ROOT, "scripts")); from trackb_music import ambient

ID = sys.argv[1]; R = json.load(open(os.path.join(ROOT, "remotion/src/fx/spec.json")))[ID]
SLUG = dict(fx1="ca1", fx2="musa", fx3="key", fx4="set9", fx5="desk", fx6="zayd", fx7="nums")[ID]
D = f"/home/claude/fx/{SLUG}"; TOT = R["total"]; N = int(TOT * SR) + SR
v, vsr = sf.read(f"{D}/src.wav");  v = v.mean(1) if v.ndim > 1 else v
if vsr != SR:
    from scipy.signal import resample_poly; v = resample_poly(v, SR, vsr)
voice = np.zeros(N)
for at, a, b in R["voice"]:
    seg = v[int(a * SR):int(b * SR)].copy(); f = int(0.01 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    i = int(at * SR); voice[i:i + len(seg)] += seg[:max(0, N - i)]
sf.write(f"{D}/voice_raw.wav", voice[:int(TOT * SR)].astype(np.float32), SR, subtype="FLOAT")

sfx = np.zeros(N); sfw = np.zeros(N); L = R["lines"]
P = lambda x, t, gn: place(sfx, x, t, gn) if t >= 0 else None
Q = lambda x, t, gn: place(sfw, x, t, gn) if t >= 0 else None
if ID == "fx1":
    for n, c in enumerate(R["counts"], 1):
        P(g["clink"](0.5), c - 0.02, 0.10)
        if n % 10 == 0: P(g["chime"](1318.5 if n < 100 else 1568.0, 1.6, 0.6), c + 0.05, 0.12)
    P(g["shimmer"](1.8), R["counts"][-1] + 0.2, 0.3); P(g["boom"](1.4), L[5]["s"] - 0.1, 0.2)
    Q(g["whoosh"](0.6, up=True), 0.0, 0.12); P(g["chime"](1046.5, 1.4, 0.5), L[1]["s"] + 3.6, 0.08)
elif ID == "fx2":
    Q(g["whoosh"](0.5, up=False), 0.02, 0.16); P(g["popdown"](0.9), 0.55, 0.22)
    P(g["shimmer"](1.4), L[2]["s"] - 0.45, 0.2); P(g["chime"](1318.5, 1.6, 0.6), L[4]["s"] + 0.2, 0.12)
    P(g["riser"](1.0), L[5]["s"] - 1.0, 0.12); P(g["boom"](1.4), L[5]["s"] - 0.05, 0.18)
    for i in range(8): P(g["step"](0.5), L[5]["s"] + 0.2 + i * 0.42, 0.10)
elif ID == "fx3":
    Q(g["whoosh2"](0.8), 0.0, 0.10); P(g["shimmer"](1.4), L[1]["s"] - 0.45, 0.18)
    P(g["boom"](1.4), L[4]["s"] + 1.25, 0.2); P(g["pop"](0.8), L[6]["s"] + 0.35, 0.16)
    for kt in R["knocks"]: P(g["knock"](1.0), kt, 0.55)
    Q(g["whoosh"](0.7, up=True), L[9]["s"], 0.14); P(g["rumble"](1.6), L[9]["s"] + 0.4, 0.2); Q(g["whoosh"](0.7, up=False), L[10]["s"] + 0.2, 0.14)
    P(g["riser"](1.2), L[11]["s"] - 1.2, 0.12); P(g["chime"](1568.0, 2.0, 0.6), L[11]["e"] + 0.3, 0.12)
elif ID == "fx4":
    Q(g["whoosh"](0.5, up=True), 0.0, 0.12)
    for i in range(7): P(g["step"](0.5), 0.15 + i * 0.36, 0.10)
    for c in R["cards"]: P(g["page_flutter"](0.7), c["a0"] - 0.3, 0.16); P(g["pop"](0.7), c["a0"] - 0.15, 0.10)
    P(g["shimmer"](1.6), L[1]["s"] - 0.4, 0.22)
elif ID == "fx5":
    Q(g["whoosh"](0.4, up=True), 0.12, 0.10); P(g["clink"](1.0), 0.55, 0.3); P(g["popdown"](0.8), 0.85, 0.18)
    for s, e, who, txt in R["bubbles"]: P(g["pop"](0.9), s, 0.14)
    P(g["boom"](1.4), R["off"] - 0.05, 0.18); P(g["shimmer"](1.6), L[6]["s"] - 0.2, 0.22)
elif ID == "fx6":
    P(g["wind"](9.0), 0.0, 0.10)
    for i in range(int((L[1]["e"] - 0.6) / 0.46)): P(g["step"](0.45 + 0.2 * rng.random()), 0.1 + i * 0.46, 0.09)
    P(g["rattle"](0.6, 8, 0.8), L[1]["s"] + 2.0, 0.14); Q(g["whoosh2"](0.8), L[2]["s"] - 0.2, 0.08)
    P(g["boom"](1.6), L[4]["s"] - 0.05, 0.22); P(g["riser"](1.4), L[7]["s"] - 1.4, 0.12); P(g["shimmer"](2.0), L[7]["s"] + 0.2, 0.28)
    P(g["boom"](1.6), L[10]["s"] - 0.15, 0.2); P(g["chime"](1568.0, 2.0, 0.6), L[10]["s"] + 0.2, 0.1)
elif ID == "fx7":
    Q(g["whoosh"](0.5, up=True), 0.02, 0.10)
    for key in ("dunya", "akhira", "adam", "isa"):
        c0, c1, n = R["counts"][key]
        for j in range(14): P(g["clink"](0.25), c0 + (c1 - c0) * (1 - (1 - j / 13) ** 1.6), 0.05)
        P(g["chime"](1318.5 if key in ("dunya", "adam") else 1568.0, 1.4, 0.6), c1 + 0.02, 0.10)
    Q(g["whoosh2"](0.7), L[1]["s"] - 0.25, 0.08); Q(g["whoosh2"](0.7), L[2]["s"] - 0.25, 0.08)
    P(g["shimmer"](1.4), L[5]["s"] - 0.45, 0.18)
    P(g["boom"](1.4), L[6]["s"] - 0.05, 0.18); P(g["popdown"](0.8), L[6]["s"] + 0.3, 0.14)
    P(g["shimmer"](1.4), L[8]["s"] - 0.45, 0.18); P(g["rumble"](1.6), L[8]["e"] + 0.2, 0.14)
    P(g["wind"](2.6), L[10]["s"] + 0.8, 0.10); P(g["chime"](1568.0, 2.0, 0.6), L[10]["s"] + 0.95, 0.12)
music = ambient(TOT, [(m[0], m[1]) for m in R["moods"]], SR)
music = np.concatenate([music, np.zeros(max(0, N - len(music)))])[:N]
mask = np.ones(N)
for c0, c1 in R["silent"]: mask[max(0, int((c0 - 0.35) * SR)):int(c1 * SR)] = 0.0
kk = int(0.35 * SR); mask = np.convolve(mask, np.ones(kk) / kk, mode="same")
for c0, c1 in R["silent"]: mask[int(c0 * SR):int(c1 * SR)] = 0.0
music *= mask
# bead clicks in fx1 are the count itself, so they stay inside the dhikr windows; everywhere else SFX follow the music mask
sfx = g["reverb"](sfx, 0.25) * (1 if ID == "fx1" else mask) + g["reverb"](sfw, 0.2)
fo = int(0.6 * SR); e = int(TOT * SR); music[e - fo:e] *= np.linspace(1, 0, fo)
for name, x in (("music", music), ("sfx", sfx)):
    x = x[:e]; x = x / (np.max(np.abs(x)) + 1e-9) * 0.7
    sf.write(f"{D}/{name}.wav", np.stack([x, x], 1).astype(np.float32), SR, subtype="FLOAT")
m_, _ = sf.read(f"{D}/music.wav")
for c0, c1 in R["silent"]:
    seg = m_[int(c0 * SR):int(c1 * SR)]; print(f"silent {c0:.2f}-{c1:.2f}: music peak {20*np.log10(np.abs(seg).max()+1e-12):.1f} dB")
print("ok", ID, TOT)
