# ep22 hooks — tools/ig/hookscore.py (RUNBOOK §2a)
Test (research/learnings.md, 7 Dec audit, still the latest): none new. The Track A command-hook test (ep16–19) is closed and
awaiting its verdict (first audit from 9 Dec 11:00 UTC; no newer audit in learnings.md at this run); the queued "specific person
named in the hook" test starts only after that verdict. Hook shape chosen by score: a real-life question + command (as ep20–21).
The hook names no specific person in the viewer's life (the neighbour/colleague/friend appear only from 10 s on), so the next
test's control stays clean. First-3-seconds format unchanged (hook from 0.03 s, Arabic word on frame 1, the gift already gliding
between the two houses on frame 1, no branding first).

Row 26 (جَزَاء, Ch.3 p.27, 55:60):
Backlog working hook: "A neighbour was kind. Repay it." = 39.2 (hooks_r0.txt; weakest STAKES).
Round 1 (hooks_r1.txt): 100.0 "Kind to you, but not Muslim? Repay the kindness."; 100.0 "Not Muslim, but kind to you? Don't be cold.";
77.8 "He was kind to you. Don't answer with coldness."; 56.0 "Kindness from another faith? Never answer it with coldness.";
40.8 "Is the reward for goodness anything but goodness?"
Stopped after round 1 (two options at 100, RUNBOOK: stop at ≥80).
CHOSEN (h_final.txt): 100.0 "Not Muslim, but kind to you? Don't be cold." (9 spoken words, "Don't be cold" ends at 2.7 s).
Chosen over the other 100 because it is the book's own sentence: p.27 "Islam does not teach us to receive kindness from people
and answer it with coldness because they follow another faith." Also p.27 "A friend who stands beside us in difficulty deserves
gratitude, whatever his religion may be."
Score: 39.2 (backlog) → 100.0.
On screen frame 1: NOT MUSLIM, BUT KIND? / DON'T BE COLD. + جَزَاء; a gift gliding from a slate house to a gold house; frost
forms over the gold house on "Don't", is banned on "cold", melts, and the house lights. Callback: the same, then the gift is
carried back on "Repay goodness with goodness."

Script (beats.py --target 62): 175 words, ~64 s estimated; final 68.3 s (64.2 s to the end card). beats.py flags: hook 3.3 s
(kept: the 100-point hook, "Don't be cold" lands at 2.2 s), long beats each carry on-screen changes (list rows appear and tick
in turn; headline swaps per half-line). The paraphrase "Goodness received. Goodness returned." was recorded but cut in the
timeline (split.py DROP) to keep the length near 65 s and every line traceable to the book.
Captions: humanize → detect: Instagram 91.7 PASS, Facebook 89.2 PASS, TikTok 77.5 PASS, YouTube 89.9 PASS, short TikTok 84.2 PASS
(after varying the sentence lengths), short YouTube 83.1 PASS; first comment 62.0 REVIEW (one sentence, kept as ep19–21).
caption.py: TikTok READY, short TikTok READY, Instagram REVIEW only for "3 asks" (question + READ + follow), which RUNBOOK
"Comments" requires.
