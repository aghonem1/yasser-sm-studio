# ep15 hooks — tools/ig/hookscore.py (RUNBOOK §2a)
Backlog working hook: "The opposite of kufr isn't faith." = 30.0 (hooks_r0.txt; SPECIFICITY 15, STAKES 20, FRONTLOAD 30, ADDRESS 35).
Also rejected on accuracy: "isn't faith" overstates the book (p.11: kufr "is not used in only one narrow sense"; elsewhere it is
the opposite of faith).
learnings.md (30 Nov) is still the newest audit: the ep08–11 first-3-seconds verdict was due from 1 Dec 11:00 UTC and no audit has
been committed since, so the queued hook-wording test has not started. ep15 holds the same first-3-seconds format (hook spoken from
0.03 s, Arabic word on frame 1, a gift with a cloth already dropping over it on frame 1, no branding first). Hook wording: a
real-life question per the task brief.

Round 1 (hooks_r1.txt): 83.0 "A blessing you never thanked for? The Qur'an calls it covered." (wording "calls it" slightly overstates);
77.4; 62.6 "What's the opposite of kufr? Not only faith. Gratitude."; 62.2; 61.2
Round 2 (hooks_r2.txt): 88.0 "... The Qur'an calls it covered, not lost." (rejected: "not lost" is not in the book); 83.0 "Never thanked
God for a blessing? The Qur'an says you covered it." (rejected: the Qur'an does not say that sentence); 81.6 "... The Qur'an's word
for it means covered."; 81.6; 75.0
Round 3 (hooks_r3.txt): 83.0 "A blessing you never thanked for? The Qur'an's word for it: covered."; 78.7 ×4. Gain < 3: stop.
CHOSEN (h_final.txt): 83.0 "A blessing you never thanked for? The Qur'an's word for it: covered."
Accuracy: The Mirror p.7 (root k-f-r = covering something already present), p.10–11 (the Qur'an places kufr opposite shukr, 14:7;
"Kufr, in this context, means covering or denying that blessing and behaving as though it had never been given"; "something known
or given is covered, denied or left unacknowledged").
Score: 30.0 → 83.0. On screen frame 1: A BLESSING / NEVER THANKED? + شُكْر + a glowing gift, a cloth dropping over it; on
"covered" the cloth lands and the headline becomes THE QUR'AN'S WORD / COVERED.

Script (beats.py --target 58): 53.1 s estimated; final 59.5 s (55.1 s to the end card). beats.py flagged the farmer line (5.1 s)
and the end question (4.4 s) as long: the farmer page changes at 12.2 (headline), 13.3 (seed), 14.8 (KAFIR), 15.6 (seed drops),
16.9 (soil closes); the three end-question rows light one by one. Loop: the callback repeats "that blessing you never thanked
for?" from the hook; end question + follow line.
Captions: humanize → detect PASS on Instagram 88.6, Facebook 89.1, TikTok 94.0, YouTube 90.4, short YouTube 79.0, short TikTok
87.1 (first draft 62.3 REVIEW on burstiness, rewritten); one-line titles and the first comment 62 REVIEW (single sentence, kept).
caption.py: TikTok READY; Instagram REVIEW only for "3 asks" (question + READ + follow), which RUNBOOK "Comments" requires.
