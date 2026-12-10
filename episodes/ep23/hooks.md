# ep23 hooks (growth sprint, research/learnings.md rules 2–3)
Test: sprint-v1 (the growth-sprint opening package, Track A from ep23; control ep16–19). hookscore.py no longer picks the hook.

Three subject-first spoken openings (rule 3: about the subject, ≤12 words, sendable):
1. "The Mirror compares a righteous person to rain." (8 words) — CHOSEN
2. "A righteous person does not ask one question before helping." (10)
3. "One Qur'anic command covers every hand that builds and every word that heals." (13: fails the 12-word limit)

Why 1: it is the book's own comparison (The Mirror Ch.6 p.58: "A righteous person is like rain. He carries benefit wherever
he is able to reach."), it opens on the subject (not on "you"), and it gives frame 0 its picture (a rain cloud over dry ground).
The backlog's opening ("The Mirror compares a righteous person to one thing: rain.") was corrected: the book also compares a
righteous person to a healthy tree (Ch.6 p.54), so "to one thing" was not true to the book.
Option 2 is kept as the short cut's caption line.
hook_score (logged only, never used to rewrite): 39.2 for the chosen line (hooks_r0.txt ranks all three: 44.4 / 39.2 / 36.4).

On screen: frame 0 = the cloud raining on cracked ground, no text; THE MIRROR COMPARES / A RIGHTEOUS PERSON / TO RAIN types in
with the voice from 0.1 s; الخَيْر at 1.0 s. Sendable last line: "Be like rain. Carry good wherever you can reach."
End question (first comment, RUNBOOK "Comments" sprint override): "Which will you carry today: a hand that builds, or a word
that heals?" (both choices named in the episode).

Script (beats.py --target 55): 141 spoken words, voice 54.97 s with end card (50.8 s to the end card). beats.py flags taken:
three long beats split into two caption lines each; teacher/doctor/neighbour line added from the same page (concrete names).
Captions (humanize → detect → caption.py, 3 rounds): Instagram 73.5 REVIEW (no FLAGGED; ≤500 characters), Facebook 69.9,
TikTok 71.0, YouTube 70.7, short (IG) 67.5, short (YouTube) 80.9 PASS; caption.py READY except "one ask" (its pattern does
not recognise "Send this to someone who…", the sprint's required ask).
