# ep24 hooks (growth sprint, research/learnings.md rules 2–3)
Test: sprint-v1 (the growth-sprint opening package, Track A from ep23; control ep16–19). hookscore.py no longer picks the hook.

Three subject-first spoken openings (rule 3: about the subject, ≤12 words, sendable):
1. "Before God holds anyone to account, He does one thing first." (11 words) — CHOSEN
2. "A person cannot hide a truth that has never reached him." (11)
3. "Some people met Islam only through anger. The Qur'an speaks about them." (12)

Why 1: it is the backlog row's spoken opening trimmed to 11 words ("the Qur'an says" dropped; the row had 14), it opens on the
subject (what God does before any account), it leaves a gap the next 3 seconds close ("a messenger", then 17:15), and it is
true to the book (The Mirror Ch.1 p.10: "If God, who fully knows every heart, establishes the truth before holding people to
account…"; 17:15 "We would never punish until We had sent a messenger."). It gives frame 0 its picture: a letter flying to a
house before the scale beside it lights. Option 2 (the book's own line, p.8) is kept in the episode and leads the short cut.
hook_score (logged only, never used to rewrite): 63.2 for the chosen line (hooks_r0.txt ranks all three: 63.2 / 54.0 / 44.4).

On screen: frame 0 = a dark house, a dim scale, a sealed letter already flying along its dotted path, no text; BEFORE GOD
HOLDS / ANYONE TO ACCOUNT / ONE THING FIRST types in with the voice from 0.1 s; رَسُول at 1.0 s.
Sendable last line: "Ignorance is not the same as rejection. Before you judge anyone, ask: what reached them?" (held ~3 s).
End question (first comment, RUNBOOK "Comments" sprint override): "How did Islam first reach the people around you: a good
Muslim, the media, or a translation?" (all three named in the episode).

Script (beats.py --target 58): 156 words, 64.0 s with the end card (60.1 s to the end card). beats.py flags: long beats are
split into two caption lines each with a picture change inside; "no loop" is a false alarm (the last spoken line repeats
"Before … anyone" from the hook).
Captions (humanize → detect → caption.py): Instagram 67.4 REVIEW (no FLAGGED; 488 characters), Facebook 67.0, TikTok 67.4,
YouTube 68.1, short (IG) 73.7 PASS, short (YouTube) 67.3; caption.py READY except "one ask" (its pattern does not recognise
"Send this to someone who…", the sprint's required ask).
