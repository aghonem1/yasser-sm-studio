# ep20 hooks — tools/ig/hookscore.py (RUNBOOK §2a)
Test (research/learnings.md, 7 Dec audit): none new. The Track A command-hook test (ep16–19) is closed and awaiting its verdict
(first audit from 9 Dec 11:00 UTC); the queued "specific person named in the hook" test starts only after that verdict. Hook shape
chosen by score; a real-life question per the task prompt. No specific person is named in the hook (keeps the next test's control
clean). First-3-seconds format unchanged (hook from 0.03 s, Arabic word on frame 1, two voices clashing and a gavel tapping over YOU
from frame 1, no branding first).

Backlog row 23 (أَجْر, Ch.4 p.38, 9:120) was skipped: quran/verse.py reports SOURCES DISAGREE on 9:120 (word 38 عَدُوّٖ: shadda and
open kasratan stored in opposite order, an order artefact after canon()'s replacements, outside the excerpt). Per the hard rule the
verse is dropped; the row is marked blocked. Its round-1 hooks (87.0 "Nobody thanked you. Was your kindness wasted?") are kept in
hooks_r1_ajr.txt for when the row is unblocked.

Row 24 (يَحْكُمُ, Ch.2 p.20–21, 22:69):
Backlog working hook: "Who settles your religious arguments?" = 37.8 (hooks_r0.txt; SPECIFICITY 15).
Round 1 (hooks_r1.txt): 77.8 "Who wins your religious arguments? Not you."; 39.2 "Arguing about religion? The final verdict isn't
yours."; 37.8 backlog; 35.4 "You read one page. Judging the whole book?"; 30.0 "Won the religious argument? It isn't settled yet."
Round 2 (hooks_r2.txt): 84.4 "Who settles your religious arguments? Not you. Never." ("Never" overclaims: rejected for accuracy);
77.8 "Who judges your religious arguments? Not you." / "Never you." / "Arguing about religion? You never get the final verdict."
Round 3 (hooks_r3.txt): 84.4 (same); 81.4 "Not you. Who settles your religious arguments?"; 80.8 "Who settles your religious
arguments? Not you. God."; 77.8 "...Never you."; gain < 3: stop.
CHOSEN (h_final.txt): 80.8 "Who settles your religious arguments? Not you. God." (7 spoken words; the verse's own answer, 22:69
"God will judge between you … concerning the matters over which you differed"; the book p.20: "Their final judgement belongs to God").
Score: 37.8 (backlog) → 80.8.
On screen frame 1: WHO SETTLES RELIGIOUS / ARGUMENTS? + يَحْكُمُ; a gold and a slate speech bubble with a red clash between them,
a gavel tapping over YOU. "Not": ban ring over the gavel, YOU struck. "God.": NOT YOU. / GOD. (the word only), the gavel rises away.

Voice: take 1 (one HeyGen call) repeated ep18's hard part and end question ("win an argument, lose the heart"; "winning, or the
person?" two days earlier), so the script's turn was rewritten from p.18 ("This is what I believe to be true" = a statement of
faith; "I know your final destiny" = a claim to knowledge that belongs to God) and generated once more (take 2, used). Take 1's
timings are in take1_rejected/.

Script (beats.py --target 63): 165 words, 60.0 s estimated; final 66.9 s (62.9 s to the end card). Long beats each carry a change
on screen (verse words light; FACTS / PARTIES / EVIDENCE tick in turn, then the gavel; four cards pop then light together; the
FAITH ✓ and VERDICT ban cards; the two answer cards light as said). Loop: the callback repeats the hook line; end question + follow.
Captions: humanize → detect: Instagram 85.7 PASS, Facebook 87.2 PASS, TikTok 85.2 PASS, YouTube 87.7 PASS, short TikTok 75.8 PASS,
short YouTube 79.4 PASS; first comment 62.0 REVIEW (one sentence, kept as ep19). caption.py: TikTok READY, short TikTok READY (after
adding "judgement"), Instagram REVIEW only for "3 asks" (question + READ + follow), which RUNBOOK "Comments" requires.
