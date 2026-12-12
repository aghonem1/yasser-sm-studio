# ep25 hooks (growth sprint, research/learnings.md rules 2–3)
Test: sprint-v1 (the growth-sprint opening package, Track A from ep23; control ep16–19). hookscore.py no longer picks the hook.

Three subject-first spoken openings (rule 3: about the subject, ≤12 words, sendable):
1. "Returning a greeting is justice. The Qur'an commands a second thing." (10 words) — CHOSEN
2. "Someone greets you. Returning it is justice. The Qur'an commands a second thing." (13; the backlog row's opening)
3. "One verse puts justice and kindness side by side. They are not the same." (14)

Why 1: it is the backlog row's spoken opening with "Someone greets you." dropped (13 → 10 words, and it no longer opens on
"you"); it opens on the subject (the returned greeting), leaves a gap the verse closes (16:90 "justice and kindness"), and is true to
the book (The Mirror Ch.4 p.35 "We act justly when we return a greeting. We act kindly when we return it with something better.";
p.36 16:90 "Surely, God commands justice and kindness."). It gives frame 0 its picture: a greeting bubble flying to a scale, with a
dim lantern beside it. Option 3 runs 14 words; option 2 is over 12 and starts on "you".
hook_score (logged only, never used to rewrite): 40.8 for the chosen line (hooks_r0.txt: 48.3 / 40.8 / 35.6 for 3 / 1 / 2).

On screen: frame 0 = a grey greeting bubble already gliding towards a tilted, dim scale, a dim lantern, no text; RETURNING A
GREETING / IS JUSTICE / A SECOND THING types in with the voice from 0.1 s; العَدْل at 1.0 s.
Sendable last line: "Return the greeting. Then return it with something better." (held ~1.7 s before the end card).
End question (first comment, RUNBOOK "Comments" sprint override): "Which is harder for you: returning a salam with something better,
or standing beside a neighbour in difficulty?" (both named in the episode).

Script (beats.py --target 62): 151 words, 63.3 s with the end card (59.0 s to the end card). beats.py flags: beats over 4 s are
split into two caption lines with a picture change inside; "no loop" is a false alarm (the last line repeats "return … greeting").
Captions (humanize → detect → caption.py): Instagram 65.3 REVIEW (no FLAGGED; 463 characters), Facebook 63.8, TikTok 65.3, YouTube
67.5, first comments 74.0, short (IG) 51.7, short (YouTube) 62.0; caption.py READY except "one ask" (its pattern does not recognise
"Send this to someone who…", the sprint's required ask).
