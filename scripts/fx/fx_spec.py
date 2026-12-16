"""Format test reels (15 Dec 2026, Ahmed: "show me the full creative"). Not for posting.
One timing spec per reel -> remotion/src/fx/spec.json (picture) and scripts/fx/fx_audio.py (sound).
Line times are the HeyGen word timings (raw voice) + the reel's voice offset."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
EX = json.load(open(os.path.join(ROOT, "remotion/src/excerpts.json")))

def L(s, e, en, ar="", kind="line"):
    return {"s": s, "e": e, "en": en, "ar": ar, "kind": kind}

R = {}

# 1 · count-along: Subhan Allah wa bihamdihi x100 (Sahih al-Bukhari 6405); The Evil I p.67
PH = (14.07, 15.95)                     # the "say it with me" reading in the raw voice = count 1
cnt = [PH[0]]
voiced = {1}
for n in range(2, 101):
    v = n in (2, 3) or n % 10 == 0
    gap = 2.05 if (v or (n - 1) in voiced) else 1.12
    cnt.append(round(cnt[-1] + gap, 3))
    if v: voiced.add(n)
OUT0 = cnt[-1] + 2.6                    # outro voice (raw 16.25-23.4) starts here
oo = OUT0 - 16.25
R["fx1"] = dict(total=round(OUT0 + 7.3 + 3.0, 2), off=0.0, moods=[[0, "dawn"], [cnt[50], "dawn"], [cnt[99], "gold"]],
    voice=[[0.0, 0.0, 16.2]] + [[round(cnt[n - 1], 3), PH[0] - 0.05, PH[1] + 0.12] for n in sorted(voiced) if n > 1] + [[round(OUT0, 3), 16.25, 23.4]],
    counts=cnt, voiced=sorted(voiced),
    lines=[L(0.30, 1.20, "One sentence.", "جملةٌ واحدة."),
           L(1.62, 7.42, "Said a hundred times a day, it wipes away sins, even if they were like the foam of the sea.", "تقولها مئةَ مرّةٍ في اليوم، فتُمحى الخطايا ولو كانت مثلَ زَبَدِ البحر."),
           L(8.06, 10.24, "The Prophet ﷺ taught it:", "علّمها النبيُّ ﷺ:"),
           L(10.71, 12.54, "", "", "phrase"),
           L(13.01, 13.70, "Say it with me.", "قُلها معي."),
           L(round(OUT0 + 0.08, 2), round(OUT0 + 3.79, 2), "When dust gathers on the heart, the light has not disappeared.", "حين يتراكمُ الغبارُ على القلب، لا يختفي النور."),
           L(round(OUT0 + 4.52, 2), round(OUT0 + 6.53, 2), "Remembrance wipes away the dust.", "الذِّكرُ يمسحُ الغبار.", "last")],
    silent=[[10.6, 12.7]] + [[round(cnt[n - 1] - 0.08, 3), round(cnt[n - 1] + 1.95, 3)] for n in sorted(voiced)],
    book="The Evil I", src="Sahih al-Bukhari 6405")

# 2 · du'a for a moment: Musa, 28:24 (The Evil I p.15)
o = 0.1
R["fx2"] = dict(total=round(20.75 + o + 2.6, 2), off=o, moods=[[0, "dusk"], [18.2, "gold"]], voice=[[o, 0.0, 20.75]],
    lines=[L(0.30 + o, 3.03 + o, "Moses had fled with nothing but his faith.", "فرَّ موسى ولم يكن معه إلا إيمانُه."),
           L(3.58 + o, 5.76 + o, "Then he stood before his Lord and prayed:", "ثم وقف بين يدي ربِّه ودعا:"),
           L(6.32 + o, 11.18 + o, "My Lord, I am truly in need of whatever good You may send down to me.", EX["fx_28_24"], "verse"),
           L(11.55 + o, 15.18 + o, "Here, the word “I” became a confession of need.", "هنا صارت كلمةُ «أنا» اعترافًا بالحاجة."),
           L(15.82 + o, 17.65 + o, "Not a declaration of superiority.", "لا إعلانًا للتفوّق."),
           L(18.29 + o, 20.17 + o, "Keep it for the day you're starting over.", "احفظه ليومٍ تبدأ فيه من جديد.", "last")],
    silent=[[6.2 + o, 11.4 + o]], ref="Qur'an 28:24", book="The Evil I")

# 3 · Qur'an discovery: 15:42 (The Evil I p.46-47)
R["fx3"] = dict(total=round(36.03 + o + 2.8, 2), off=o, moods=[[0, "night"], [31.0, "night"], [33.0, "dawn"]], voice=[[o, 0.0, 36.03]],
    lines=[L(0.34 + o, 4.86 + o, "There's a verse where Allah tells Satan exactly what he can't do.", "آيةٌ يُخبرُ فيها اللهُ الشيطانَ بما لا يستطيعه."),
           L(5.38 + o, 8.83 + o, "Indeed, over My servants you shall have no authority, except those who follow you of the deviators.", EX["fx_15_42"], "verse"),
           L(9.43 + o, 11.31 + o, "Notice what Allah does not say.", "تأمَّلْ ما لم يقُلْه الله."),
           L(11.56 + o, 13.90 + o, "He does not say Satan will never whisper.", "لم يقُل إنّ الشيطانَ لن يوسوسَ أبدًا."),
           L(14.46 + o, 17.57 + o, "What Allah denies is something greater: authority.", "ما نفاه اللهُ أعظم: السُّلطان."),
           L(18.17 + o, 20.86 + o, "Every day, Satan stands at the door of the heart.", "كلَّ يومٍ يقفُ الشيطانُ على بابِ القلب."),
           L(21.50 + o, 22.56 + o, "He carries no key.", "لا يحملُ مفتاحًا."),
           L(22.90 + o, 23.84 + o, "He simply knocks.", "إنّما يطرُق."),
           L(24.40 + o, 25.76 + o, "Again. And again.", "مرّةً، ومرّةً أخرى."),
           L(26.42 + o, 28.42 + o, "If the heart opens, he enters.", "إن فُتِحَ القلبُ دخل."),
           L(28.89 + o, 31.07 + o, "If it remains closed, he walks away.", "وإن بقيَ مُغلقًا انصرف."),
           L(31.32 + o, 35.55 + o, "There is a profound difference between hearing a whisper, and obeying it.", "بين سماعِ الوسوسةِ وطاعتِها فرقٌ عظيم.", "last")],
    silent=[[5.2 + o, 9.1 + o]], knocks=[23.63 + o, 24.40 + o, 25.29 + o], ref="Qur'an 15:42", book="The Evil I")

# 4 · complete set: the nine sentences of prayer (My Prayer Ch.4-11)
W9 = json.load(open("/home/claude/fx/set9/words.json"))
cards, cur = [], None
tags = {"warm", "pause", "sincere"}
import re
isar = lambda w: re.search(r"[؀-ۿ]", w) is not None
for w, s, e in W9:
    if w in tags: continue
    if isar(w):
        if cur is None or cur.get("en0") is not None: cur = {"a0": s, "a1": e, "en0": None, "en1": None}; cards.append(cur)
        cur["a1"] = e
    elif cur is not None:
        if cur["en0"] is None: cur["en0"] = s
        cur["en1"] = e
EN9 = [("Allah is greater than everything seeking to occupy your heart.", "اللهُ أكبرُ من كلِّ ما يزاحمُ قلبَك.", "takbir", "p.31"),
       ("Every blessing goes back to its true Source.", "كلُّ نعمةٍ تعودُ إلى مصدرِها الحقيقي.", "stand", "p.35"),
       ("My Lord is Magnificent, and I am His needy servant.", "ربّي عظيم، وأنا عبدُه الفقير.", "ruku", "p.41"),
       ("Allah hears the one who praises Him, and answers.", "اللهُ يسمعُ مَن حمِدَه، ويُجيب.", "rise", "p.42"),
       ("Praise for what He gave, and for what He withheld.", "حمدٌ على ما أعطى، وعلى ما منع.", "stand", "p.43"),
       ("At your lowest, you call Him the Most High.", "وأنت في أدنى موضع، تُسبِّحُه الأعلى.", "sujud", "p.44"),
       ("Even in the heart of worship, you never stop needing forgiveness.", "حتى في قلبِ العبادة، لا تستغني عن المغفرة.", "sit", "p.46"),
       ("Alone with your Lord, you're brought back to His servants.", "وحدَك مع ربّك، ثم تُعادُ إلى عباده.", "sit", "p.50"),
       ("You leave prayer carrying peace and mercy to people.", "تخرجُ من الصلاة حاملًا السلامَ والرحمةَ للناس.", "salam", "p.52")]
PJ = json.load(open(os.path.join(ROOT, "trackb/phrases.json")))
AR9 = [PJ["takbir"]["ar"], EX.get("fx_1_2_hamd", "الْحَمْدُ لِلَّهِ"), PJ["ruku"]["ar"], PJ["rafa"]["ar"], PJ["tahmid"]["ar"], PJ["sujud"]["ar"], PJ["jalsa"]["ar"], PJ["tahiyyat"]["ar"], PJ["taslim"]["ar"]]
TR9 = [PJ[k]["tr"] for k in ("takbir",)] + ["Al-hamdu lillah"] + [PJ[k]["tr"] for k in ("ruku", "rafa", "tahmid", "sujud", "jalsa", "tahiyyat", "taslim")]
c9 = [dict(a0=round(c["a0"] + o, 3), a1=round(c["a1"] + o, 3), en0=round(c["en0"] + o, 3), en1=round(c["en1"] + o, 3), ph=AR9[i], tr=TR9[i], en=EN9[i][0], ar=EN9[i][1], pose=EN9[i][2], page=EN9[i][3]) for i, c in enumerate(cards[:9])]
R["fx4"] = dict(total=round(61.23 + o + 3.6, 2), off=o, moods=[[0, "dawn"], [34.0, "dawn"], [45.0, "gold"]], voice=[[o, 0.0, 61.23]], cards=c9,
    lines=[L(0.30 + o, 5.08 + o, "Nine sentences carry your whole prayer. Here is what each one means.", "تسعُ جُمَلٍ تحملُ صلاتَك كلَّها. وهذا معنى كلِّ واحدةٍ منها."),
           L(58.12 + o, 60.47 + o, "Save this, and pray slower tonight.", "احفظْ هذا، وصلِّ الليلةَ بتمهُّل.", "last")],
    silent=[], book="My Prayer")

# 5 · everyday parable: two colleagues (The Evil I p.28-29; 7:12, 7:23); wordless story first, voice from 13 s
o5 = 13.0
R["fx5"] = dict(total=round(16.36 + o5 + 2.4, 2), off=o5, moods=[[0, "dawn"], [o5, "dusk"], [o5 + 12.0, "gold"]], voice=[[o5, 0.0, 16.36]],
    lines=[L(0.2, 3.0, "Two colleagues. One mistake.", "زميلان. وخطأٌ واحد.", "title"),
           L(0.30 + o5, 1.07 + o5, "Both slipped.", "كلاهما زلّ."),
           L(1.66 + o5, 2.82 + o5, "One defended himself.", "أحدُهما دافعَ عن نفسه."),
           L(3.46 + o5, 4.44 + o5, "The other turned back.", "والآخرُ رجع."),
           L(5.08 + o5, 7.42 + o5, "Satan said: “I am better than him.”", EX["fx_7_12"], "verse"),
           L(7.89 + o5, 11.09 + o5, "Adam said: “Our Lord, we have wronged ourselves.”", EX["fx_7_23"], "verse"),
           L(12.06 + o5, 15.48 + o5, "Repentance begins the moment we stop defending ourselves.", "تبدأُ التوبةُ حين نكُفُّ عن الدفاع عن أنفسنا.", "last")],
    bubbles=[[2.2, 4.4, "A", "Not my fault."], [4.6, 6.8, "A", "Who put it there?"], [7.2, 9.4, "B", "I got it wrong."], [9.6, 12.4, "B", "I'll fix it."]],
    silent=[[5.0 + o5, 11.3 + o5]], refs="Qur'an 7:12 · 7:23", book="The Evil I")

# 6 · seerah story: Zayd ibn Harithah (Ibn Hisham 1/264; Ibn Sa'd 1/497) -> webinar 9 Jan
R["fx6"] = dict(total=round(41.44 + o + 3.4, 2), off=o, moods=[[0, "dawn"], [24.0, "dusk"], [26.0, "gold"]], voice=[[o, 0.0, 41.44]],
    lines=[L(0.30 + o, 3.37 + o, "A father searched for his stolen son for years.", "أبٌ ظلَّ يبحثُ سنواتٍ عن ابنِه المخطوف."),
           L(3.97 + o, 8.45 + o, "When he finally found him in Makkah, he offered any price to take him home.", "ولمّا وجدَه أخيرًا في مكّة، عرضَ أيَّ ثمنٍ ليعودَ به."),
           L(8.92 + o, 11.65 + o, "The man the boy lived with said: let him choose.", "فقال الرجلُ الذي يعيشُ عنده الغلام: خيِّروه."),
           L(11.99 + o, 15.44 + o, "If he chooses you, take him, with no ransom at all.", "إن اختاركم فخذوه بلا فِداء."),
           L(15.95 + o, 17.96 + o, "The boy was Zayd ibn Harithah.", "كان الغلامُ زيدَ بنَ حارثة."),
           L(18.30 + o, 19.41 + o, "And he chose to stay.", "فاختار أن يبقى."),
           L(19.88 + o, 23.93 + o, "He said he had seen something in this man that he would never trade for anyone.", "وقال إنّه رأى من هذا الرجل ما لا يختارُ عليه أحدًا."),
           L(24.76 + o, 29.11 + o, "That man was Muhammad ﷺ, years before the revelation.", "كان ذلك الرجلُ محمّدًا ﷺ، قبل البعثةِ بسنوات."),
           L(29.75 + o, 32.78 + o, "And Zayd would be among the very first to believe.", "وكان زيدٌ من أوائلِ مَن آمن."),
           L(33.38 + o, 35.13 + o, "Who believed first, and why?", "مَن آمنَ أوّلًا، ولماذا؟", "last"),
           L(35.67 + o, 40.88 + o, "Yasser Fares tells the story live, on Saturday, the ninth of January.", "يرويها ياسر فارس مباشرةً، يومَ السبت التاسع من يناير.", "invite")],
    silent=[], src="Ibn Hisham, al-Sirah 1/264 · Ibn Sa'd, al-Tabaqat 1/497")

# 7 · numbers (pattern of @frames.of.quran, 16 Dec: counted pairs + a verse; our own look and script).
# Counts checked 16 Dec in two Hafs texts (fawazahmed0 ara-quranuthmanihaf + quran-json): every form of the word,
# with و ف ب ل and the vocative attached. al-dunya 115 / al-akhira 115; Adam 25 / Isa 25 (both sources agree).
# Month (12) dropped: the two texts differ by one. "They said / Say" (332/332) dropped: 337 by this method.
R["fx7"] = dict(total=round(33.80 + o + 3.2, 2), off=o, moods=[[0, "night"], [18.0, "night"], [31.6, "gold"]], voice=[[o, 0.0, 34.28]],
    lines=[L(0.30 + o, 3.16 + o, "The Qur'an mentions this world 115 times.", "يذكرُ القرآنُ الدنيا ١١٥ مرّة."),
           L(3.97 + o, 6.61 + o, "And the Hereafter? 115 times.", "والآخرة؟ ١١٥ مرّة."),
           L(7.13 + o, 9.09 + o, "Adam is named 25 times.", "ويُذكَرُ آدمُ باسمه ٢٥ مرّة."),
           L(9.60 + o, 11.39 + o, "And Jesus? 25 times.", "وعيسى؟ ٢٥ مرّة."),
           L(11.81 + o, 13.81 + o, "Then one verse puts them side by side:", "ثمّ تجمعُ بينهما آيةٌ واحدة:"),
           L(14.20 + o, 17.48 + o, "Indeed, the example of Jesus to Allah is like that of Adam.", EX["fx7_3_59a"], "verse"),
           L(18.16 + o, 20.08 + o, "So is this world equal to the Hereafter?", "فهل تُساوي الدنيا الآخرة؟"),
           L(20.74 + o, 21.43 + o, "Allah answers:", "يُجيبُ الله:"),
           L(22.02 + o, 26.21 + o, "But you prefer the worldly life, while the Hereafter is better and more enduring.", EX["fx7_87_16"] + " " + EX["fx7_87_17"], "verse"),
           L(27.23 + o, 31.33 + o, "My Prayer calls this world a passage, and the Hereafter the lasting home.", "الدنيا ممرّ، والآخرةُ الدارُ الباقية."),
           L(31.79 + o, 33.80 + o, "Same count. Only one of them lasts.", "العددُ واحد. ولا يبقى إلا إحداهما.", "last")],
    words=dict(dunya=EX["fx7_w_dunya"], akhira=EX["fx7_w_akhira"], adam=EX["fx7_w_adam"], isa=EX["fx7_w_isa"]),
    counts=dict(dunya=[2.0 + o, 3.1 + o, 115], akhira=[5.38 + o, 6.5 + o, 115], adam=[8.28 + o, 9.0 + o, 25], isa=[10.58 + o, 11.3 + o, 25]),
    silent=[[14.1 + o, 17.7 + o], [21.9 + o, 26.4 + o]], refs=["Qur'an 3:59", "Qur'an 87:16–17"], book="My Prayer p.39")

json.dump(R, open(os.path.join(ROOT, "remotion/src/fx/spec.json"), "w"), ensure_ascii=False, indent=0)
for k_, v in R.items(): print(k_, v["total"], len(v["lines"]))
