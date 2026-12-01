# ep14 hooks — tools/ig/hookscore.py (RUNBOOK §2a)
Backlog working hook: "A city that didn't need sameness." = 44.4 (hooks_r0.txt; SPECIFICITY 15, ADDRESS 35)
learnings.md (30 Nov): the first-3-seconds test (ep08–11) is judged at the first audit from 1 Dec 11:00 UTC; no audit has been
committed since, so the queued hook-wording test has not started. ep14 holds the same first-3-seconds format (hook spoken from 0.03 s,
Arabic word on frame 1, a wall already rising between YOU and NEIGHBOUR on frame 1, no branding first). Hook wording: a real-life
question per the task brief.

Round 1 (hooks_r1.txt): 57.6 "In Medina, the Prophet didn't make everyone believe the same."; 42.2 "Different faiths, one city. How did Medina work?";
37.8 "Must your neighbour share your faith?"; 37.8 "Do they need your faith to share your street?"; 37.8 "Can you live beside someone of another faith?"
Round 2 (hooks_r2.txt): 79.4 "Must your neighbour share your faith? Not in the Prophet's Medina."; 78.0; 77.8; 60.8; 42.2
Round 3 (hooks_r3.txt): 83.0 "Must your neighbour share your faith first? Never in the Prophet's Medina." (rejected: "Never" overstates the book);
79.4; 75.1; 62.4; 57.6
CHOSEN (h_final.txt): 83.0 "Must your neighbour share your faith first? Not in the Prophet's Medina." (real-life question + the book's answer)
Accuracy: The Mirror p.4 ("he did not require them to become religiously identical before they could share one society"), p.64
("The Prophet did not tell the people of Medina, 'We cannot live together until all our beliefs become the same.'").
Score: 44.4 → 83.0. On screen frame 1: SHARE YOUR FAITH / FIRST? + أُسْوَة + a wall rising between YOU and NEIGHBOUR; then FIRST? struck,
✗ on the wall, it tumbles, NOT IN / MEDINA.

Script (beats.py --target 55): 56.4 s estimated; final 60.1 s (55.6 s to the end card). beats.py flagged beats over 4 s (verse, the Medina
list, "did not build it on fear", admire/follow, protect): each has changes inside (houses pop as named; walls rise, struck, fall;
ADMIRE struck → footprints; arrow → shield). Loop: the callback repeats "share your faith first?" from the hook; end question + follow line.
Captions: humanize → detect PASS on all (79.4–88.3; the one-line first comment 62 REVIEW, kept as it is the question itself); caption.py:
TikTok and short REVIEW only for a missing search term; Instagram REVIEW only for "3 asks" (question + READ + follow), which RUNBOOK
"Comments" requires.
