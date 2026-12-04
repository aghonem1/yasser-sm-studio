# ep17 hooks — tools/ig/hookscore.py (RUNBOOK §2a)
Test (research/learnings.md, 3 Dec audit, Track A experiment log): hook wording = viewer-directed command (ep16–19; this is the
second), ≤7 spoken words, wording only from the book, first-3-seconds format unchanged (hook from 0.03 s, Arabic word on frame 1,
motion in the first second: the HATRED weight drops onto the scale and tips it by 0.5 s, no branding before the hook).
Control = ep12–15 (questions).

Backlog working hook: "Angry at them? Still be fair." = 59.6 (hooks_r0.txt; ADDRESS 35, a question, not a command).
Round 1 (hooks_r1.txt, commands): 52.2 "Don't let your hatred make you unjust." / 52.2 "Don't let anger break your scale of justice." /
51.0 / 48.6 / 37.8. Weakest everywhere: SPECIFICITY (15, no name or number).
Round 2 (hooks_r2.txt): 100.0 "Don't let hatred make you unjust. Only God judges." REJECTED: off-message (the book's point here is
that WE must stay just, p.19 "we oppose that injustice fairly"; "only God judges" would misstate it). 81.4 "Don't let hatred make
you unjust. God says so." / 81.4 "…lead you from justice. God's command." / 81.4 "Don't let your anger break God's scale." (not in
the book's words). Weakest: STAKES.
Round 3 (hooks_r3.txt): all 81.4 (gain 0 < 3: stop). But all 9 spoken words, over the test's ≤7.
7-word round (hooks_r3b_7words.txt): 84.4 "You hate them? Still be just. God's command." (opens with a question: breaks the command test);
81.4 "Don't let hatred make you unjust. Ever." (scorer counts the capitalised "Ever." as a concrete marker: a heuristic quirk;
the line is true to the book); 81.4 ×2; 77.8.
CHOSEN (h_final.txt): 81.4 "Don't let hatred make you unjust. Ever." (7 spoken words, a command)
Accuracy: The Mirror p.19 and p.46: 5:8 "Do not let your hatred of a people lead you away from justice. Be just; that is nearer to
God-consciousness."; p.46 "Islam does not allow even justified anger to break the scale of justice." ("Ever.")
Score: 59.6 → 81.4. On screen frame 1: DON'T LET HATRED / MAKE YOU UNJUST + شَنَآن + a gold scale; the red HATRED weight lands on its
left pan by 0.5 s and tips it; a red ban ring on "unjust"; the ring thumps on "Ever.".

Script (beats.py --target 58): 56.0 s estimated at 165 wpm; final 63.3 s (59.2 s to the end card). beats.py flagged beats over 4 s
(verse, "not everyone…", garment, balanced scale, end question): each split into two caption lines, and each has a change inside it
(verse words light as said and the weight lifts off on "Be just"; two appeal rows drawn one after the other; the robe lifted off then
banned; the scale settles, glows, two people land; LOVED/DISLIKED cards lit as said). "Nothing concrete" in beats 7–9: cards SORROW
(heart) / ANGER AT INJUSTICE (tipped scale), GRIEF → HATRED, ONE INJUSTICE → ANOTHER. Loop: the callback repeats the hook line;
end question + follow line.
Captions: humanize → detect PASS on Instagram 85.0, Facebook 83.6, TikTok 82.7, YouTube 80.4, short TikTok 79.8, short YouTube 84.7;
first comment 62.0 REVIEW (single sentence, kept). caption.py: TikTok READY; short TikTok READY after adding "Quran 5:8"; Instagram
REVIEW only for "3 asks" (question + READ + follow), which RUNBOOK "Comments" requires.
