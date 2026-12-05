# ep18 hooks — tools/ig/hookscore.py (RUNBOOK §2a)
Test (research/learnings.md, 3 Dec audit, Track A experiment log): hook wording = viewer-directed command (ep16–19; this is the
third), ≤7 spoken words, wording only from the book, first-3-seconds format unchanged (hook spoken from 0.03 s, Arabic word on
frame 1, motion in the first second: the red hammer over THEM swings down from 0.12 s and lands by 0.5 s, no branding first).
Control = ep12–15 (questions).

Backlog working hook: "Won the argument, lost the person?" = 44.4 (hooks_r0.txt; a question, not a command; SPECIFICITY 15, ADDRESS 35).
Round 1 (hooks_r1.txt, commands): 87.0 "Stop winning arguments. You're losing hearts." REJECTED for accuracy: the book never says to
stop winning arguments (p.21: "A person may win an argument yet lose the heart of the person before him"), so the line would
misstate it. 85.8 "Don't break the person. Reveal the truth." (p.21: "The purpose of dialogue is not to break another person but to
reveal the truth."); 54.6 "Don't win the argument and lose the heart." (8 words); 52.2; 30.0. Weakest: SPECIFICITY.
Round 2 (hooks_r2.txt): 85.8 (same), 80.2 "Don't win the argument. Win the person." (not the book's words), 66.2, 52.2, 44.4. Gain 0 < 3: stop.
CHOSEN (h_final.txt): 85.8 "Don't break the person. Reveal the truth." (7 spoken words, a command, the book's own sentence)
Score: 44.4 → 85.8. On screen frame 1: DON'T BREAK / THE PERSON + جَادِلْهُم; YOU and THEM at the two ends of a gold bridge, a red
hammer raised over THEM swings down by 0.5 s; red ban ring on "break"; on "Reveal the truth." the hammer lifts away and a lantern
lights over the bridge.

Script (beats.py --target 58): 147 words, 53.5 s estimated; final 51.4 s (47.5 s to the end card). beats.py flagged beats over 4 s
(verse, agree/differ, purpose, win/lose, prove/worse light, end question): each is two caption lines with a change inside (verse
words light as said and three cards pop: WISDOM, GOOD COUNSEL, THE BEST MANNER; AGREE then DIFFER ticked; hammer banned then
lantern ticked; trophy ticked then heart crossed; WRONG stamp then the mirror cracks). Loop: the callback repeats the hook line;
end question + follow line.
Captions: humanize → detect PASS on Instagram 81.6, Facebook 80.1, TikTok 87.1, YouTube 88.9 (after a voice pass; first 76.4
REVIEW), short TikTok 89.1, short YouTube 87.3; first comment 62.0 REVIEW (single sentence, kept). caption.py: TikTok READY, short
TikTok READY; Instagram REVIEW only for "3 asks" (question + READ + follow), which RUNBOOK "Comments" requires.
