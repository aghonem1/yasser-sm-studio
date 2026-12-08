# ep21 hooks — tools/ig/hookscore.py (RUNBOOK §2a)
Test (research/learnings.md, 7 Dec audit): none new. The Track A command-hook test (ep16–19) is closed and awaiting its verdict
(first audit from 9 Dec 11:00 UTC, after this run); the queued "specific person named in the hook" test starts only after that
verdict. Hook shape chosen by score: a real-life question + answer + command (as ep20). The hook says "him" (the person of another
faith) but names no specific person in the viewer's life (parent, sibling…), so the next test's control stays clean. First-3-seconds
format unchanged (hook from 0.03 s, Arabic word on frame 1, a wall rising between two houses from frame 1, no branding first).

Row 25 (دِين, Ch.3 p.27–28, 109:6):
Backlog working hook: "They differ from you. Not enemies." = 77.8 (hooks_r0.txt).
Round 1 (hooks_r1.txt): 77.8 "Disagrees with your faith? Not your enemy."; 77.8 "Kind to other faiths? Your faith won't weaken.";
47.0 "They reject your religion. Are they your enemy?"; 45.0 "Everyone who disagrees with you is an enemy? No."; 39.2 "Different
faith, same street. Enemy or neighbour?"
Round 2 (hooks_r2.txt, STAKES): 84.4 "Disagrees with your faith? Not your enemy. Don't hate him."; 81.4 "Not your faith? Not your
enemy."; 81.4 "Kind to other faiths? You won't lose your faith."
Round 3 (hooks_r3.txt, FRONTLOAD): 100.0 "Not your faith? Not your enemy. Don't hate him."; 84.4; 83.0 "... Don't despise him."
CHOSEN (h_final.txt): 100.0 "Not your faith? Not your enemy. Don't hate him." (9 spoken words, payload "Not your enemy" at 1.1 s).
Book support: p.28 "One of the mistakes that opens the door to extremism is the belief that every person who disagrees with us must
be an enemy. But disagreement does not have to become hatred."; p.5 "Our differences need not make us enemies."; p.14 "to differ
without hatred"; p.70 "We may be different, but we are not enemies."
Score: 77.8 (backlog) → 100.0.
On screen frame 1: NOT YOUR FAITH? / NOT YOUR ENEMY. + دِين; a gold and a slate house with a wall rising between them; ban ring on
"enemy"; the wall falls on "hate" and both houses light. Callback: the same, ending in a bridge between the houses.

Script (beats.py --target 60): 162 words, 58.9 s estimated; final 64.5 s (60.4 s to the end card). beats.py flags: hook 3.3 s
(kept: the 100-point hook, "Not your enemy" lands at 1.1 s), beat 3 split into question + "That's a mistake.", long beats each
carry an on-screen change (verse words light; ladder rows tick and strike in turn).
Captions: humanize → detect: Instagram 100 PASS, Facebook 100 PASS, TikTok 85.5 PASS, YouTube 96.3 PASS, short TikTok 93.2 PASS,
short YouTube 94.7 PASS (after merging two short sentences); first comment 62.0 REVIEW (one sentence, kept as ep19/20).
caption.py: TikTok READY, short TikTok READY (after adding the verse line), Instagram REVIEW only for "3 asks" (question + READ +
follow), which RUNBOOK "Comments" requires.
