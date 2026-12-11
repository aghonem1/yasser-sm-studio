"""B16 say-along (RUNBOOK_B "Say-along variant"): the voice reads the phrase at normal pace with short gaps.
Slow ONLY the two readings of the phrase a little (rubberband, pitch and formants kept) and open a real pause after each,
so the viewer can say it along. Everything else is the HeyGen take untouched. Word times in spoken.json are remapped.
Run once: EP_DIR=episodes_b/b16 python3 scripts/episodes/b16_slow.py   (keeps src_orig.wav / spoken_orig.json)
"""
import os, json, shutil, subprocess, numpy as np, soundfile as sf
D = os.environ["EP_DIR"]
if not os.path.exists(f"{D}/src_orig.wav"):
    shutil.copy(f"{D}/src.wav", f"{D}/src_orig.wav"); shutil.copy(f"{D}/spoken.json", f"{D}/spoken_orig.json")
a, sr = sf.read(f"{D}/src_orig.wav")
if a.ndim > 1: a = a.mean(1)
SP = json.load(open(f"{D}/spoken_orig.json"))
TEMPO = 0.85
# segments cut in silence (RMS < -55 dB at both edges; measured 11 Dec): the two readings of رَبِّ اغْفِرْ لِي
SEG = [(4.80, 6.30, 0.80), (6.33, 7.95, 0.70), (14.80, 14.80, 1.20)]   # (start, end, extra silence added after); a zero-length
# segment only inserts silence (after "…in your next prayer.": the phrase glows on screen, silent, for the viewer to say along)
def stretch(x):
    tmp_in, tmp_out = f"{D}/_seg_in.wav", f"{D}/_seg_out.wav"
    sf.write(tmp_in, x, sr, subtype="FLOAT")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", tmp_in, "-af", f"rubberband=tempo={TEMPO}:pitch=1:formant=preserved:transients=smooth", tmp_out], check=True)
    y, _ = sf.read(tmp_out); os.remove(tmp_in); os.remove(tmp_out)
    return y if y.ndim == 1 else y.mean(1)
parts, pos = [], 0.0
for s, e, gap in SEG:
    parts.append(a[int(pos * sr):int(s * sr)])
    if e > s:
        y = stretch(a[int(s * sr):int(e * sr)])
        f = int(0.004 * sr); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
        parts.append(y)
    parts.append(np.zeros(int(gap * sr))); pos = e
parts.append(a[int(pos * sr):])
out = np.concatenate(parts)
sf.write(f"{D}/src.wav", out, sr, subtype="FLOAT")
def remap(t):
    shift = 0.0
    for s, e, gap in SEG:
        L = (e - s) / TEMPO
        if t < s: return t + shift
        if t <= e: return s + shift + (t - s) / TEMPO
        shift += L - (e - s) + gap
    return t + shift
json.dump([[w, round(remap(s), 4), round(remap(e), 4)] for w, s, e in SP], open(f"{D}/spoken.json", "w"), ensure_ascii=False)
print("src", round(len(a) / sr, 2), "->", round(len(out) / sr, 2), "s")
