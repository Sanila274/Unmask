# Test results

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
4,000 made-up people per row, run through the app's own code: `node tests/simulate.js`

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

## How to show that the new questions work

This needs real people. Decide the pass marks before looking at the answers. The numbers below are our own
starting points, not official limits.

| Step | Who | What we look at | Keep a question if |
|---|---|---|---|
| 1. Is it clear? | 8-10 people, thinking out loud | Do they read it the way we meant it? | Nobody misreads it |
| 2. Does it belong? | About 200 people | Does it go with the other 7 in its theme? | Correlation with the rest is 0.20 or more, each side is picked by at least 15%, "Neither fits" is under 20% |
| 3. Does it last? | 50 or more of them, 2-4 weeks later | Same theme results the second time? | 0.70 or more for each theme |
| 4. Is it the right thing? | The same 200 | Does it follow free IPIP scales on the same subject? | Clearly related to the matching scale, less to the others |
| 5. Is the soul real? | 50 or more pairs who know each other well | Does a friend's view match the choices better than the statements? | Choices match at least as well as statements |

Step 5 tests the main idea of Unmask. If friends agree with the statements and not with the choices,
the soul is not the truer half, and we have to change what the app says.

## Not tested yet

- The result descriptions. Nobody has checked whether people recognise themselves.
- The 132 new questions of the Full version, the 33 extra ones, the 44 in Go deeper, and the eight faces.
- Any language except English.
- Whether the 7 opposite pairs feel like real contradictions to people. The "seldom feel blue"
  pair may clash because the words are hard, not because the person is.
