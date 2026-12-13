# ep26 hooks (growth sprint, research/learnings.md rules 2–3)
Test: sprint-v1 (the growth-sprint opening package, Track A from ep23; control ep16–19). hookscore.py no longer picks the hook.

Three subject-first spoken openings (rule 3: about the subject, ≤12 words, sendable):
1. "Before any label, God honoured every human being." (8 words) — CHOSEN
2. "The Qur'an says who God honoured. It names no race, nation or religion." (13; over 12, and "names no religion" can be misheard)
3. "God honoured the children of Adam. Not one race. Not one religion." (12; "not one race" can be misheard as "no race")

Why 1: the backlog row's opening ("God says He honoured someone. The verse names no race, no nation, no religion.") runs 14 words; option 1
keeps its subject (God's honour of every person) and takes the book's own section title for the turn ("Human Dignity Comes Before Our
Labels", The Mirror Ch.3 p.26; 17:70 "We have certainly honoured the children of Adam."; "The verse does not say that God honoured only
one race, nation or religious community. Human beings possess a God-given dignity because they are children of Adam."). It opens on the
subject, is 8 words, and is the line a viewer would send. It gives frame 0 its picture: five different people, five crowns falling to them.
hook_score (logged only, never used to rewrite): 59.6 (hooks_r0.txt: 59.6 / 57.6 / 52.6 for 1 / 3 / 2).

On screen: frame 0 = five plain faceless people of different tones and heights, five gold crowns already falling, no text; BEFORE ANY
LABEL / GOD HONOURED / EVERY HUMAN BEING types in with the voice from 0.1 s; كَرَّمْنَا at 1.0 s; crowns land from "honoured" to "being".
Sendable last line: "Human dignity comes before our labels." (the book's section title; held ~1.8 s before the end card).
End question (first comment, RUNBOOK "Comments" sprint override): "Which is harder for you: disagreeing without insulting, or staying fair
to someone whose idea you reject?" (both named in the episode).

Script (beats.py --target 55): 122 spoken words, 53.9 s with the end card (49.8 s to the end card). beats.py flags: two beats over 4 s
(lines 7 and 11 of the plain script) each carry a picture change inside (crowns glow on "dignity"; shield, scale, bubble pop on their
words); "no loop" is a false alarm (the last line repeats "label(s)").
Captions (humanize → detect → caption.py): Instagram/TikTok 57.2 REVIEW (no FLAGGED; 441 characters), Facebook 61.5, YouTube 60.9,
short (IG) 63.3, short (YouTube) 64.9, first comments 74.0; caption.py READY except "one ask" (it does not recognise "Send this to
someone who…") and "human dignity" as a search term (it is in the hashtag #HumanDignity).
