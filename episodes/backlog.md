# One Word — episode backlog (from *The Mirror*, Yasser Fares)

Each run takes the first row whose status is `todo`, then marks it `done` in log.json. Rows marked `blocked` are skipped.
On-air numbers follow the order made (26 Nov: aḥsan aired as 08, so the wasat row moved to 09).
Page = printed page number in the book (PDF page = printed page + 9 in the project copy).
Every verse must be pulled with `quran/verse.py` (two-source check). English verse renderings come from the book.
Never invent a hadith, a scholarly position or a reference. Anything not in the book: leave it out.

| # | Word (Arabic, with tashkeel) | Root letters (spoken as names) | Source in the book | Verse(s) | Working hook (≤5 words on frame 1) | Status |
|---|---|---|---|---|---|---|
| 01 | كُفْر | كاف فاء راء | Ch.1 p.7–14 | 57:20, 2:89, 13:40 | "Kufr doesn't mean what you think." | done |
| 02 | لَيِّنًا | لام ياء نون | Ch.4 p.37–38 | 20:44, 2:83 | "Speak softly… to Pharaoh?" | done |
| 03 | لِتَعَارَفُوا | عين راء فاء | Ch.3 p.24–31 | 49:13, 17:70 | "Only two kinds of people." | done |
| 04 | البَلَاغ | باء لام غين | Ch.2 p.16 | 13:40, 88:21–22 | "You were never asked to judge." | done |
| 05 | إِكْرَاه | كاف راء هاء | Ch.2 p.17 | 2:256, 18:29 | "Stop forcing faith." (hook 51→84.4) | done |
| 06 | بِرّ | باء راء راء | Ch.3 p.26 | 60:8 | "Don't stop at being fair." (hook 54.6→100) | done |
| 07 | غُلُوّ | غين لام واو | Ch.5 p.44–45 | 4:171 | "Don't confuse extreme with faithful." (hook 51→84.4) | done |
| 08 | أَحْسَن | حاء سين نون | Ch.4 p.36 | 41:34 | "Not good. Better." (hook 80.2→84.4) | done |
| 09 | وَسَطًا | واو سين طاء | Ch.5 p.45 | 2:143 | "Balance is not halfway." | blocked: verse.py SOURCES DISAGREE on 2:143 (26 Nov; أُمَّة tanween coded U+08F0 vs U+0657). Needs Ahmed's manual check before use |
| 10 | طَيِّبَة | طاء ياء باء | Ch.4 p.34–35 | 14:24 | "One word can grow a tree." | blocked: verse.py SOURCES DISAGREE on 14:24 (26 Nov). Needs a manual check |
| 11 | قِسْط | قاف سين طاء | Ch.3 p.29–30 | 4:135, 5:8 | "Your parents are wrong. Would you still testify against them?" (hook 25.8→80.0; aired as 09, 4:135 only) | done |
| 12 | وِزْر | واو زاي راء | Ch.3 p.30 | 6:164 | "Nobody carries your group's guilt." | blocked: verse.py SOURCES DISAGREE on 6:164 (26 Nov). Needs a manual check |
| 13 | صَالِح | صاد لام حاء | Ch.6 p.53–55 | 2:277, 2:220 | "Hours of prayer, and still not righteous? Ask your neighbour." (hook 27.6→80.0; aired as 10, 2:277 only) | done |
| 14 | فَسَاد | فاء سين دال | Ch.6 p.59–60 | 2:11–12 | "Sure you're only doing good? The Qur'an warns: maybe not." (hook 48.6→100; aired as 11, + p.54–55) | done |
| 15 | إِصْلَاح | صاد لام حاء | Ch.6 p.56 | 11:88 | "Who should you fix first? Not them. You." (hook 37.8→100; aired as 12) | done |
| 16 | مُذَكِّر | ذال كاف راء | Ch.2 p.16 | 88:21–22 | "Control their faith? Not your job. You only remind." (hook 48.6→100; aired as 13, + p.13) | done |
| 17 | أُسْوَة | همزة سين واو | Ch.7 p.63–72 | 33:21 | "Must your neighbour share your faith first? Not in the Prophet's Medina." (hook 44.4→83.0; aired as 14) | done |
| 18 | شُكْر | شين كاف راء | Ch.1 p.10 | 14:7, 76:3 | "A blessing you never thanked for? The Qur'an's word for it: covered." (hook 30.0→83.0; aired as 15, 14:7 only, + p.7–8) | done |
| 19 | تُزَكُّوا | زاي كاف واو | Ch.5 p.47 | 53:32 | "Don't declare yourself pure. Only God knows." (hook 49.8→100; aired as 16) | done |
| 20 | شَنَآن | شين نون همزة | Ch.2 p.19; Ch.5 p.46 (When Emotion Becomes a Door to Manipulation) | 5:8 | "Don't let hatred make you unjust. Ever." (hook 59.6→81.4; aired as 17, + Ch.2 p.20 garment/scale) | done |
| 21 | جَٰدِلْهُم | جيم دال لام | Ch.2 p.21–22; Ch.4 p.36–37 | 16:125 | "Don't break the person. Reveal the truth." (hook 44.4→85.8; aired as 18, 16:125 words 0–10) | done |
| 22 | تَنْهَىٰ | نون هاء ياء | Ch.6 p.57–58 (A Righteous Person Makes Others Feel Safe) | 29:45 | "Don't leave prayer on the mat. Carry it." (hook 37.8→80.2; aired as 19) | done |
| 23 | أَجْر | همزة جيم راء | Ch.4 p.38 (Kindness Is Never Lost) | 9:120 | "Kind, and never thanked?" (round-1 best 87.0 "Nobody thanked you. Was your kindness wasted?", ep20/hooks_r1_ajr.txt) | blocked: verse.py SOURCES DISAGREE on 9:120 (8 Dec; word 38 عَدُوّٖ, shadda and open kasratan stored in opposite order after canon(), outside the excerpt words 46–51). Needs Ahmed's decision (manual check, or verse.py re-normalising after its replacements) |
| 24 | يَحْكُمُ | حاء كاف ميم | Ch.2 p.20–21 (Final Judgement Requires Complete Knowledge) | 22:69 | "Who settles your religious arguments? Not you. God." (hook 37.8→80.8; aired as 20, + p.18 statement of faith vs claim, p.22) | done |
| 25 | دِين | دال ياء نون | Ch.3 p.27–28 (Difference Is Not Hostility) | 109:6 | "Not your faith? Not your enemy. Don't hate him." (hook 77.8→100; aired as 21, + p.28 Kindness Does Not Weaken Faith) | done |
| 26 | جَزَاء | (root not spoken: the book gives none) | Ch.3 p.27 (People Are Known Through Their Conduct) | 55:60 | "Not Muslim, but kind to you? Don't be cold." (hook 39.2→100; aired as 22, + p.29 Prejudice Creates Walls) | done |
| 27 | الخَيْر | خاء ياء راء | Ch.6 p.58–59 (Goodness Knows No Religious Boundary) | 22:77 | "The Mirror compares a righteous person to rain." (spoken opening; "to one thing" dropped: the book also compares him to a tree, p.54; aired as 23, + p.62 Be an Addition to Life) | done |
| 28 | رَسُول | راء سين لام | Ch.1 p.9–10 (The Difference Between Ignorance and Rejection) | 17:15 | "Before God holds anyone to account, the Qur'an says He does one thing first." (spoken opening, growth sprint 10 Dec; aired as 24, trimmed to 11 words "Before God holds anyone to account, He does one thing first.", + p.8, p.11, Ch.2 p.15) | done |
| 29 | العَدْل | عين دال لام | Ch.4 p.35–36 (Beyond Fairness) | 16:90 | "Someone greets you. Returning it is justice. The Qur'an commands a second thing." (spoken opening, growth sprint 10 Dec; aired as 25, trimmed to 10 words "Returning a greeting is justice. The Qur'an commands a second thing.", 16:90 words 0–4, no root letters spoken) | done |
| 30 | كَرَّمْنَا | كاف راء ميم | Ch.3 p.26 (Human Dignity Comes Before Our Labels) | 17:70 (words 0–3) | "God says He honoured someone. The verse names no race, no nation, no religion." (spoken opening, growth sprint 10 Dec; aired as 26, rewritten to 8 words "Before any label, God honoured every human being.", + p.25 "Religious difference does not erase the human being standing before us.", no root letters spoken) | done |
| 31 | أَعْلَمُ | عين لام ميم | Ch.2 p.21 (Final Judgement Requires Complete Knowledge) | 16:125 (words 11–21) | "A judge needs the facts, both sides and the evidence. Judging a heart needs more." (spoken opening, growth sprint 10 Dec; on-screen head stays ≤5 words) | todo |
| 32 | المُحْسِنِين | حاء سين نون | Ch.4 p.34 (Islam Is Seen Through Kindness: one cruel word may place a wall) | 2:195 (words 10–13) | "Many people will never read the Qur'an. The Mirror says they read something else." (spoken opening, growth sprint 10 Dec; on-screen head stays ≤5 words) | todo |
| 33 | إِيَابَهُم | همزة ياء باء | Ch.1 p.14 (The Central Meaning); Ch.2 p.24 (The Central Message) | 88:25–26 | "The Mirror closes two chapters with the same two verses." (spoken opening, growth sprint 10 Dec; on-screen head stays ≤5 words) | todo |
| 34 | المُفْسِد | فاء سين دال | Ch.6 p.55 (Righteousness and Corruption: the tongue, the mind, a relationship corrupted) | 2:220 | "Water is corrupted when it can no longer be used safely. The Mirror says a tongue can be too." (spoken opening, growth sprint 10 Dec; on-screen head stays ≤5 words) | todo |
| 35 | حُسۡنًا | (root not spoken: the book gives none) | Ch.4 p.34 (Speak Kindly to People: "The wording is broad and beautiful: 'to people.' It does not say only to Muslims") | 2:83 (words 15–17) | "One Qur'anic command about speech names who it is for: people." (spoken opening, growth sprint 14 Dec; on-screen head stays ≤5 words) | todo |
| 36 | ٱسۡتَطَعۡتُ | (root not spoken: the book gives none) | Ch.6 p.56–57 (Begin with Yourself: "The words 'as far as I am able' contain both responsibility and mercy") | 11:88 (words 22–26) | "Prophet Shu'ayb promised reform, with a limit: as far as I am able." (spoken opening, growth sprint 14 Dec; words only, no depiction) | todo |
| 37 | بِمُصَيۡطِرٍ | (root not spoken: the book gives none) | Ch.1 p.13 (We Do Not Possess the Keys to Human Hearts) | 88:22 | "Even the Prophet ﷺ was not appointed to control people's hearts." (spoken opening, growth sprint 14 Dec; on-screen head stays ≤5 words) | todo |
| 38 | ٱلرُّشۡدُ | (root not spoken: the book gives none) | Ch.2 p.17 (There Is No Compulsion in Religion: "The heart is not opened by force. It is opened by truth, wisdom and sincere reflection.") | 2:256 (words 4–8) | "Force can make a tongue speak. The Mirror says it cannot open a heart." (spoken opening, growth sprint 14 Dec; on-screen head stays ≤5 words) | todo |
| 39 | شَآءَ | (root not spoken: the book gives none) | Ch.2 p.17–18 (Faith Involves Choice: "We see the choice. God sees the road that led to it.") | 18:29 (words 0–9) | "We see a person's choice. God sees the road that led to it." (spoken opening, growth sprint 14 Dec; on-screen head stays ≤5 words) | todo |

Hadith-based ideas (only with the book's exact wording and source line, Arabic from the book page image, and Yasser's check):
- "His character was the Qur'an" — Sahih Muslim (book p.76)
- "The strong one controls himself when angry" — al-Bukhari & Muslim (book p.51)
