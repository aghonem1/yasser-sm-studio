# ep19 hooks — tools/ig/hookscore.py (RUNBOOK §2a)
Test (research/learnings.md, 3 Dec audit, Track A experiment log): hook wording = viewer-directed command (ep16–19; this is the
fourth and last), ≤7 spoken words, wording only from the book, first-3-seconds format unchanged (hook spoken from 0.03 s, Arabic
word on frame 1, motion in the first second: YOU walk off the prayer mat from 0.12 s, leaving the lantern behind; no branding
first). Control = ep12–15 (questions).

Backlog working hook: "Does your prayer follow you home?" = 37.8 (hooks_r0.txt; a question, not a command; SPECIFICITY 15,
STAKES 20, FRONTLOAD 30).
Round 1 (hooks_r1.txt, commands from p.57–58): 52.2 "Don't leave your prayer on the mat." (p.58: "Its influence should
continue beyond the prayer mat."); 52.2 "Don't let your prayer end at the greeting." (p.58: "Prayer does not end when the
worshipper gives the final greeting."); 48.6 "Let your prayer stop your lies."; 37.8 "Take your prayer beyond the prayer mat.";
37.8 "Check what your prayer stops." Weakest: SPECIFICITY (15) on all.
Round 2 (hooks_r2.txt): 81.4 "Don't leave your prayer on the mat. Ever." (8 words; "Ever" adds nothing the book says);
80.2 "Don't leave prayer on the mat. Carry it." (7 words; carrying the prayer beyond the mat is the book's point, p.58);
55.8 / 54.6 "Don't let (your) prayer stop at the mat."; 52.2 "Never leave your prayer on the mat." Best ≥ 80: stop.
CHOSEN (h_final.txt): 80.2 "Don't leave prayer on the mat. Carry it." (7 spoken words, a command, the book's image)
Score: 37.8 (backlog) → 80.2 (52.2 after round 1). On screen frame 1: DON'T LEAVE PRAYER / ON THE MAT + تَنْهَىٰ; a prayer mat
with a lit lantern; YOU (a warm light) walks off the mat in the first second, the lantern stays; red ban ring over it on "mat";
on "Carry it." the lantern rises and follows YOU, brighter, tick.

Script (beats.py --target 56): 150 words, 54.5 s estimated; final 59.8 s (55.9 s to the end card). beats.py flagged beats over
4 s (neighbour/colleague, appearance/lying, truthful/patient/just, end question): each is two caption lines with a change inside
(NEIGHBOUR then COLLEAGUE cards ticked; APPEARANCE → LYING crossed; three fruits pop on the tree as said; three answer cards lit
as said). Loop: the callback repeats the hook line; end question + follow line.
Captions: humanize → detect: Instagram 89.5 PASS, Facebook 68.1 REVIEW → 86.8 PASS (burstiness pass), TikTok 69.1 REVIEW →
86.1 PASS, YouTube 79.0 PASS, short TikTok 73.2 REVIEW → 77.0 PASS (one rewrite rejected: it added a claim the book does not
make), short YouTube 75.1 PASS, short Instagram 80.1 PASS; first comment 62.0 REVIEW (single sentence, kept). caption.py: TikTok
READY, short TikTok READY; Instagram REVIEW only for "3 asks" (question + READ + follow), which RUNBOOK "Comments" requires.
