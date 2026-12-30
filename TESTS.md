# Test results

The newest version comes first. Everything marked **simulated** uses made-up people. It shows whether the asking works,
not whether the questions are good. Only real testers can show that.

## Version 3, 30 December 2026

What is new: everyone gets a main and a second face, answers have a strength ("a bit" or "a lot"), the mask gets pairs of
descriptions, chapter 1 stops early where a trait is clear, and there are 108 more questions (543 in all: 50 Big Five
statements, 141 statements, 24 pairs, 328 situations).

### Before and after (simulated)

The same 19,200 made-up people took both versions: 30 for each of the 64 pairs of mask and soul, in ten kinds of people.
They were made after the rules were final. `node tests/simulate.js 30 202`

| | Version 2 | Version 3 |
|---|---|---|
| Questions, average | 222 | 198 |
| Questions, 9 in 10 people | 205-241 | 164-246 |
| Right soul is the first or second face | 77% | 82% |
| Right mask is the first or second face | 67% | 79% |
| Both | 52% | 66% |
| Right soul is the first face | 54% | 59% |
| Right mask is the first face | 45% | 57% |
| People who are not close to the middle: soul / mask in the first two | 87% / 76% | 92% / 89% |
| More than two faces shown: soul / mask | 23% / 39% | 12% / 17% |
| Clear themes that are right | 87% | 89% |
| "It depends" that is right | 87% | 93% |

Version 2 did not name a first and second face. For the comparison it got its best two.

- **Every outcome can happen.** All 64 pairs were found, and all 24 combinations of first and second face, for the mask and
  for the soul. The rarest came up 730 times. No face is found much less often than another (soul 80-83%, mask 79-81%).
  In version 2 the faces that care about others' views were found less often (mask 61-65% against 68-73%).
- **By kind of person,** right soul / right mask in the first two: ordinary 84 / 82, mild 73 / 70, strong 92 / 90, uneven
  questions 77 / 79, agrees with everything 85 / 82, careless 76 / 67, tired 82 / 82, always "a lot" 81 / 78, always "a bit"
  83 / 81, one way at home and another outside 83 / 81.
- **The odds can be believed.** When the test says 60-70%, it is right 66% of the time; 70-80%: 74%; 80-90%: 82%; 90-100%: 92%.
- **Length.** Half the people need 193 questions or fewer, 99 in 100 need 267 or fewer. The longest was 303.
- **Extra round.** About 14% of ordinary people get one, with 14 questions on average and never more than 30.
- **Many faces.** People who really are in the middle on two or three lines get more than two faces 28% of the time,
  everyone else 12%. So the test still tells some people "two" when "many" would be truer.
- **The same person twice,** with other questions the second time: the first face is the same in 52% (mask) and 58% (soul).
  The first face of test 1 is among the two of test 2 in 76% and 79%. A clear theme is clear again on the same side in 57%, and
  never on the other side.
- **Not taking it seriously.** Tapping at random gives a clear theme in 1 of 25 and rarely sets off a warning. Always the same button,
  always neutral, or agreeing with everything ends with all eight faces and a warning.

What did not get better: real leans are found a little less often (41% against 45%), because the test now stops earlier on
themes that do not matter for the faces.

### Real answers

`python tests/real_answers.py path/to/big5.rda`, 15,637 adults, no simulated people:

| Check | Result |
|---|---|
| Shorter chapter 1: questions asked | 36 of 50 on average, 9 in 10 people between 28 and 43 |
| Same result (low, middle, high) as with all 50 | 98% |
| Average difference of a score | 0.15 of 5 |
| How strongly people answer | One answer with a strength is worth 1.24 without |
| Three more statements before a slip | Drop 63% of the claims that other answers contradict, 12% of those they confirm |

The limits for chapter 1 were set on one half of these people and checked on the other half (98.3% the same).

### The page itself

- **A second copy of the rules** (`tests/rules.py`, written separately): the same next question 199,238 times and the same results for
  900 people, 0 differences. Found on the way: when two lines are exactly equal, rounding could decide. Now both copies use nine digits.
- **In a real browser:** 2 complete run-throughs by tapping, 300 finished tests, 60 answers changed afterwards, the extra round skipped
  and resumed, Go deeper, a second test, and 5,500 random taps: every title, face, theme, count and list of answers as in `rules.py`.
- **Saved answers from every earlier version** still load. They keep the old answers and only ask what is new (28 to 138 questions
  in our tries), or show the result without the new questions.
- **Second test:** most questions are new. In our tries 7 to 51 of about 160 had been seen before, mostly near the end.
- All 543 question pages and all other pages fit a phone that is 320 pixels wide, with normal and large text.
- One tap takes 4 to 6 ms on a simulated phone that is six times slower, at most 22 ms.

**Not tested:** real people, a real iPhone, WeChat.

### The model, in numbers

A theme has a place **v** from -4 (side B) to 4 (side A) in steps of 0.25, and a difference **d** from -1.5 to 1.5: close to home
the person is at v + d, out in the world at v - d.

- **Before any answer:** v is 80% a bell curve with spread 1.4 and 20% one with spread 0.3. d is 75% spread 0.3 and 25% spread 1.2.
- **A choice:** someone at place u picks side A with odds S(0.86 u), where S(x) = 1 / (1 + e^-x). "A lot" for A has odds
  S(0.86 u - h), and for B S(-0.86 u - h). h depends on how often this person taps "a lot": 2.08 times the point of the bell curve
  that leaves half of that share above it. The share starts as 5 of 10 and is rounded to 5%. "Neither fits" counts for nothing.
- **A theme** is clear at 90% for A (v above 0.3, and above 0 in both parts of life) or B, from 6 answers on. "It depends" needs 65% for
  more than 0.3 one way at home and more than 0.3 the other way outside. Asking stops when five more answers in one
  direction (seven for "it depends") could not settle it, after 16 situations, or after four times "Neither fits".
- **A line of the soul** is the average of its two themes, which usually agree a little (correlation 0.3), and of up to 8 situations of
  its own. The odds of side A are the share of the bell curve above 0, with its middle and spread, and 0.1 added to the variance
  for what the model does not know.
- **A line of the mask:** a rating counts 0.5 per step of place with a variance of 1.15, a pair 0.75 with a variance of 1.3 ("a lot" is 2,
  "a bit" 1). Before any answer: spread 1.5, correlation 0.3. 0.2 is added to the variance.
- **What one more question is worth:** the expected gain in 0.35 times the chance that the first face is right plus 0.65 times the chance
  that one of the first two is, over the next 6 choices or 3 statements. A line of the soul is asked about while that is above
  0.0009 and it has fewer than 34 choices. With more than two faces left: above 0.0004 and fewer than 54, at most 30 questions in all. A line of
  the mask: above 0.0008 (0.0004 with more than two faces) and fewer than 26 answers.
- **Chapter 1:** after 5 to 9 statements on a trait, stop when the sum is at most 8, 11, 14, 17, 20 or at least 21, 25, 28, 31, 34, or,
  from 6 on, in the middle: 18, 20-22, 22-26, 24-30.

These numbers were tuned on made-up people. They were not sensitive: changing any of them by a fifth moved the results by about one point.

---

## Version 1 and 2

**Update, 24 December:** the app no longer compares people with a group. The real answers
below are used only to test the scoring. Fixes 1 to 3 are replaced as described in each.

Run on 23 December 2026. To repeat: `python tests/validate.py path/to/big5.rda`

**Real data:** answers to the same 50 statements from adults on openpsychometrics.org,
taken from the CRAN package `frequency` 0.4.1. 15,735 rows, 15,637 used after dropping
73 impossible ages, 1 unanswered item and 24 people who gave one answer throughout.
The raw answers are not stored in this repo.

## What passed (real data)

| Check | Result |
|---|---|
| Statements scored in the right direction | 50 of 50 |
| Statements that group with their own trait | 50 of 50 |
| Reliability (alpha) | Extraversion 0.89, Agreeableness 0.83, Conscientiousness 0.81, Emotional steadiness 0.87, Imagination 0.79 |
| App against a separate Python calculation | 601 answer sets (500 real), 0 differences |

The app was also run start to finish: save, resume, change an answer, delete, undo,
saving off, keyboard, 320 px phone, light and dark. It made no outside requests.

## What failed, and what changed

**1. High and low cut-offs.** Fixed cut-offs (below 2.5, above 3.5) called 73% of people
high on imagination and 72% high on agreeableness. The app no longer says high or low. It says how
the person mostly describes themselves, or that it is mixed.

**2. The contradiction rule for the Full version.** It gave nearly everyone a gap.

| Rule | People told they have a gap by chance |
|---|---|
| First rule, real data, 5 comparisons, no true gap | 39% |
| First rule, simulated, 12 traits, no true gap | 72% |
| First rule, simulated, 12 traits, normal differences between saying and choosing | 99% |
| Second rule, simulated, 12 traits | 5% |

Both rules are dropped. A gap is now counted from the person's own linked answers: 7 of 8
must go against what they said (see PLAN.md). Not tested on people yet.

**3. Careless answers.** The app warns when 45 or more answers are the same, or when 4 or
more of 7 opposite pairs clash. This is weak: it catches only about 5% of simulated random
clickers (and flags 0.6% of real people). A stronger check needed group data and was removed.

## Opposite pairs (new)

Among the real answers, 45% of people had at least one clashing pair. The app shows the
pair and asks which is closer to the truth. Checked on 401 answer sets: 0 differences.

*Everything from here to "Go deeper" describes version 1, with fixed questions.*

## Full version, 24 December 2026

The code was tested. **The 132 new questions were not tested on people.**

| Check | Result |
|---|---|
| All 182 questions shown once, 5 chapter pages | Yes |
| Every theme has 3 statements and 8 choices, sides shown first equally often | 12 of 12 |
| Same theme twice in a row | Never |
| Report against a separate calculation | 400 simulated answer sets, 0 differences |
| Random tapping (simulated, 200 people) | 92.5% of themes "not settled"; 23% of people got at least one false slip |

Also tested: back button on every page, the phone's own back, resume, Quick to Full,
change an answer, delete, undo, 320 px phone, dark mode.

**Biggest unknown:** if most people pick the same side of a theme because one answer simply
sounds better, the report will show a slip that is about our wording, not about them.
Only real testers can show this.

## Simulated people, 24 December 2026

Everything here is **simulated**. It shows how the rule behaves, not how real people answer.
4,000 made-up people per row, run through the app's own code at the time.

| Made-up person | Slip shown | Holds | Leaning | Not settled |
|---|---|---|---|---|
| Honest, acts to type 80% of the time | 0.0% of themes | 38% | 31% | 30% |
| Honest, acts to type 90% of the time | 0.0% | 65% | 23% | 10% |
| Really slips, 80% of the time | 38% | 0.0% | 31% | 30% |
| Really slips, 90% of the time | 66% | 0.0% | 23% | 10% |
| No real lean, but claims one | 2.5% | 2.4% | 18% | 77% |
| No real lean, and 80% of people pick the nicer answer | 19% | 19% | 31% | 30% |

Someone with no real lean anywhere still has a 26% chance of at least one false slip.

What changed because of this:

- **Too strict.** 6 of 8 is now shown as "Leaning, but not sure" instead of nothing.
- **Nicer answers cause false slips.** 13 questions were reworded where one side sounded better
  or where most people would give the same answer. This was judged by reading, not by data.
- **Unclear reports.** If 9 or more themes are unclear, the report says so. This showed for all
  simulated random tappers, but also for 24% of honest people who act to type 80% of the time.

## The faces, 24 December 2026

All **simulated**. The app matched a separate calculation on 880 answer sets, including all
12 mask and soul pairs and all 4 "Unmasked" results, with 0 differences.

4,000 made-up people per row, each with a real side on both lines:

| They act to type | Clear without extras | Right soul in the end | Between | Wrong soul | Mask and soul clash by mistake |
|---|---|---|---|---|---|
| 60% of the time | 2% | 4% | 96% | 0.1% | 4.1% |
| 70% | 13% | 27% | 73% | 0.0% | 3.9% |
| 80% | 50% | 76% | 24% | 0.0% | 1.4% |
| 90% | 93% | 99% | 1% | 0.0% | 0.2% |

So the faces are rarely wrong, but people with a mild lean will mostly get "between".
Found and fixed on the way: "Neither fits" was pushing people to the middle, so the rule
now counts the lead between the two sides.

Whether closeness goes with devotion, and conflict with control, is our own reasoning.
Real answers have to show it.

## Reveal, picture and colours, 25 December 2026

- Testers said the blindfold did not fall. It did in Full, but fast and behind the results, and
  never in Quick. It now has its own screen. Checked step by step in Full, Quick and reduced motion.
- Pictures: all 6 themes, 6 borders and 3 shapes drawn; the longest results and names fit.
- Colours no longer need a browser from 2024 or newer.
- **Only tested in the Chrome engine.** Safari on iPhone and in-app browsers such as WeChat
  still need a check on a real phone.

## Eight faces, 25 December 2026

All **simulated**. The app matched a separate calculation on 1,360 answer sets, including all
56 mixed pairs and all 8 "Unmasked" results, with 0 differences. This replaces the four-face numbers above.

| They act to type | Right and clear | Right but light | Even | Wrong soul | Mask and soul differ by mistake | Extra questions |
|---|---|---|---|---|---|---|
| 60% of the time | 0.7% | 21% | 74% | 5.2% | 5.1% | 26 |
| 70% | 15% | 58% | 27% | 0.5% | 8.5% | 20 |
| 80% | 67% | 31% | 2.0% | 0.1% | 4.0% | 10 |
| 90% | 99% | 1.5% | 0.0% | 0.0% | 0.3% | 2 |

The "light" level is why more people get a face than with four faces. The price: people with no
real lean at all still get a wrong or light face about 1 time in 10.

Whether approval and rejection belong on one line is our own reasoning. So are the long
descriptions. Real answers have to show it.

## Full check, 27 December 2026

- **Results contradicted themselves.** A theme could say "you chose closeness" while the face said
  "own space". With simulated people whose 12 themes have nothing to do with each other (the worst
  case), this happened in 42-83% of reports. Split lines now count as even, which leaves 8-14%, and
  each of those is now explained in the results.
- **Seven questions said "they" or "someone" without saying who.** Reworded; the answers mean the same,
  so saved answers are kept.
- **Random tapping:** 3,600 random taps in 8 runs, with reloads and the phone's back button. No errors,
  never a blank page, nothing wider than the screen.
- **Scoring:** 1,360 simulated answer sets matched a separate calculation, 0 differences.

## Who is the person? 27 December 2026

27 choice questions now name the person, because the honest answer depends on how close they are.
For 20 of them this could change the answer, so people who already answered are asked those again.
Checked: 18 come back in the main test (the other 2 are in the extra round), the rest of the answers stay, and
1,360 simulated answer sets still score with 0 differences.

## Go deeper, 27 December 2026

- Four new themes, 44 questions. Played through: all 44 shown once, results open on the new part,
  mask and soul stay the same.
- 400 simulated answer sets (1,600 theme results) matched a separate calculation, 0 differences.
- Answers saved in every older version still load. Stopping halfway and going back to the results works.
- This shows the scoring works. It does not show that the questions measure worry, trust and so on.

## Version 2: the adaptive test, 27 December 2026

After the first 134 questions, the answers now decide what comes next (the rules are in PLAN.md).

### How the rules were chosen

- **Exact calculation, no simulation:** every possible path for one theme, over 40,320 simple stopping rules,
  compared with the best rule that is mathematically possible.
- **Simulated people:** 3,400 settings for the whole test.
- **My first idea was wrong.** With a looser "it depends" rule, more than half of those claims would have been false.
- **Dropped:** asking more statements whenever someone is unclear (it created false slips), and claims such as
  "clear at home, mixed outside" (real only 60 to 78% of the time). The app shows those counts without a claim.

### Real people: does stopping early work?

Real answers, 15,637 adults, five traits with 10 statements each: `python tests/real_answers.py path/to/big5.rda`

| Rule | Asked | Settled | 3 answers never used agree |
|---|---|---|---|
| Fixed: 5 of 6 | 6.0 | 40.9% | 95.6% |
| Adaptive: 5 of 5, or 6 of 7 | 6.1 | 44.3% | 95.8% |

A small, real gain. The bigger gain is the double-check. When someone's other answers clearly pointed the other way,
three more statements removed 62% of those first claims, and only 12% of the ones that were right.

### Simulated people: version 1 against version 2

`node tests/simulate.js 2027 120 20`: 21,600 made-up people of nine kinds (ordinary, tired, careless, agreeing with
everything, mild, often "Neither fits", few with a mask, and two with uneven questions). Averages:

| | Version 1 | Version 2 |
|---|---|---|
| Questions | 203 | 222 |
| Slips that are real | 48% | 67% |
| Slips that are plainly false | 14% | 6% |
| Real leans found | 33% | 43% |
| Clear results that are right | 78% | 83% |
| "It depends" found, and right | not possible | 20%, 82% |
| Same clear result a second time | 43% | 54% |
| A different clear result a second time | 0.1% | 0.5% |
| Face lines wrong | 2.6% | 2.3% |
| Whole soul face right | 48% | 48% |
| People with no lean who still get a claim | 11% | 13% |

In the same format as the older tables (people with a real side who act to type 80% of the time): 51% of themes settle
correctly, 38% before. At 90%: 84%, 65% before. Tapping at random gives a clear theme 4% of the time, 7% before.

**What did not get better:** the faces. A mild lean needs more answers than one sitting can give.

**The biggest risk.** If our questions pull people as unevenly as real statements often do, only about 3 in 4 clear results
are right, and asking more does not help (74% before and now). Only real answers can show which questions do this.
As a first step, all 256 situations were read for balance. About 25 were rewritten because one side sounded nicer, or
because nearly everyone would answer differently at home than outside. That was judged by reading, **not by data**.

### Does the app do what the rules say?

The rules were written a second time in Python, from the description (`tests/rules.py`).

| Check | Result |
|---|---|
| Next question and result, step by step, 600 simulated people, 139,729 questions | 0 differences |
| Results page in the browser, 400 simulated people | 0 differences |
| One complete run by tapping, 220 questions | Every question as predicted |
| 75 answers changed in finished tests | Extra questions come up when needed, results follow |
| Tests saved by every earlier version (7 kinds) | Answers kept, 36 to 95 more asked in a Full test |
| Start again | None of the first 48 choices repeat |
| Random taps, back, changes and reloads: 3,600 in 8 runs, and 2,800 during the follow-ups | No errors, always in step with the rules |
| All 435 question pages on a 320 px phone | Fit |
| A phone 6 times slower than the test computer | 3 ms per tap |

Bugs found and fixed on the way: an empty results page, a counter that seemed stuck, two boxes touching, and
rating buttons that ended below a small screen.

## The Me page, 28 December 2026

Tested in the browser: colors, text size and animations stay after a reload and win over the phone's own setting;
history, opening an old result without touching the current test, remove and undo; backup moved to a second device,
a wrong file refused; delete everything leaves nothing stored; dark mode changed in the middle of a question; keeping
turned off; every page at 320 px with large text. Not tested on a real iPhone or inside WeChat, where saving a
backup file may be blocked.

## How to show that the new questions work

This needs real people. Decide the pass marks before looking at the answers. The numbers below are our own
starting points, not official limits.

| Step | Who | What we look at | Keep a question if |
|---|---|---|---|
| 1. Is it clear? | 8-10 people, thinking out loud | Do they read it the way we meant it? | Nobody misreads it |
| 2. Does it belong? | About 200 people, half starting with each half of the pool | Does it go with the others in its theme? | Correlation with the rest is 0.20 or more, each side is picked by at least 15%, "Neither fits" is under 20% |
| 3. Does it last? | 50 or more of them, 2-4 weeks later | Same theme results the second time? | 0.70 or more for each theme |
| 4. Is it the right thing? | The same 200 | Does it follow free IPIP scales on the same subject? | Clearly related to the matching scale, less to the others |
| 5. Is the soul real? | 50 or more pairs who know each other well | Does a friend's view match the choices better than the statements? | Choices match at least as well as statements |

Step 5 tests the main idea of Unmask. If friends agree with the statements and not with the choices,
the soul is not the truer half, and we have to change what the app says.

## Not tested yet

- The result descriptions. Nobody has checked whether people recognise themselves.
- All 256 situations, the 24 extra ones, the 105 statements that are not Big Five, and the eight faces.
- Whether people find about 220 questions too long, and how long they really take.
- Any language except English.
- Whether the 7 opposite pairs feel like real contradictions to people. The "seldom feel blue"
  pair may clash because the words are hard, not because the person is.
