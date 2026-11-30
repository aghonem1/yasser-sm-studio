# yasser-sm-studio

`RUNBOOK.md` is the source of truth for making and publishing reels, carousels and teasers. Track B (the daily "phrase you say every day" reel in the light stick-figure style, from 26 Nov 2026) follows `RUNBOOK_B.md` on top of it. The weekly quiz reel (The One Word Challenge, Saturdays) follows `quiz/README.md`; the weekly list reel (The List, Wednesdays) follows `list/README.md`. `research/learnings.md` holds the current rules and tests and is read first.

Marketing skills are installed in `.claude/skills/` (index: `.claude/skills/README.md`). Before any marketing, copy, campaign, email, SEO or analytics work, read `.agents/product-marketing.md` and the skills that README maps to the job. Order of precedence: the content rules in `.agents/product-marketing.md` and `RUNBOOK.md`, then `research/learnings.md`, then the skills.

Track A animation (Ahmed, 1 Dec 2026): every One Word episode is built on the One Word kit, `remotion/src/oneword/kit.tsx`, by copying `remotion/src/oneword/Ep13_Mudhakkir.tsx` (RUNBOOK §5 "Style lock"), and must pass `cd remotion && COMP=epNN node qa_oneword.mjs 5` before the full render. This holds even where a task prompt still names `remotion/src/episodes/Ep04_Balagh.tsx` as the reference: that file is history for the storyboard thinking only; do not copy its code or its look.
