# Unmask: plan

*For souls in disguise.*

Status: first draft. Items marked **OPEN** are not decided.

## What it is

A serious personality test for adults. It shows the gap between who people say
they are and how they choose, and it shows the answers behind every claim.

It is not medical, does not diagnose, and does not match people with each other.

## Decisions so far

- Adults only (18+), confirmed before the first question.
- Several languages, each with its own separate interface. Never mixed on a screen.
- Two versions: Quick and Full.
- Light and dark modes.
- Logo idea: a brain, a soul and a blindfold. The soul is a wisp. Drafts are in `brand/`, not final.
- Every page ends with the name Sanila.N.K.
- No AI inside the app. Scoring is fixed rules, run on the person's own device.

## Two versions

| | Quick | Full |
|---|---|---|
| Purpose | Big Five check | The whole test |
| Questions | 50 | 182, plus up to 33 for people in the middle, plus 44 for people who choose Go deeper |
| Time (estimate, to be tested) | 5-8 minutes | 30-45 minutes, in 5 chapters |
| Result | Five trait scores in plain words | Traits, gaps, blind spots, pulls |
| Contradictions | Only between opposite statements | Between saying and choosing |

Quick must not claim to find someone's hidden side. It only has self-ratings.

Full saves after every answer, so people can stop and come back.
Tired people answer carelessly, so longer is only better if they can take breaks.

### Full version, by chapter

1. **How you see yourself** (50): the same Big Five statements as Quick, so answers carry over.
2. **What you say matters to you** (36): 3 statements for each of 12 themes.
3. **What you would do** (40): everyday situations, 5 for each of the first 8 themes.
4. **What you have done** (24): the last real time, 3 for each of the first 8 themes.
5. **Who you choose** (32): choices between people, 8 for each of the last 4 themes.

Changed from the first plan: chapter 1 was going to be 116 questions. We kept the 50 that
were tested on real answers, so the extra time goes to the new part instead.

Every choice question also has "Neither fits", which counts for neither side.

### Go deeper (optional, after the results)

44 more questions on four everyday themes, 3 statements and 8 choices each: **worry**, **trust**,
**acting fast**, **good enough**. They follow the same rule as the other themes and do not change
the mask or the soul.

Fixed rules: everyday habits only. Nothing about sleep, appetite, low mood, panic, voices or self-harm.
No condition is named, hinted at or screened for, in the app or behind the scenes. The app says so
before the chapter and on the About page.

### The 12 themes

- **About you:** conflict, closeness, rejection, control, approval, being wrong, knowing
  yourself, following through.
- **Who you choose:** agrees or argues, steady or exciting, blunt or gentle, independent or devoted.

## Traits

- **Base:** openness, conscientiousness, extraversion, agreeableness, emotional sensitivity
- **With others:** need for closeness, fear of rejection, handling conflict, need for control
- **Inner honesty:** need for approval, self-awareness, owning mistakes

## What a report may say

1. **Pattern:** you tend to do X.
2. **Gap:** you say X, but you choose Y.
3. **Blind spot:** you rate yourself high on X, but your past behaviour does not show it.
4. **Pull:** you are drawn to X, though you say you want Y.
5. **Not enough evidence:** your answers do not settle this.

Rules for every claim:

- At least 3 answers behind it, shown to the person.
- Specific enough to be wrong. No lines that would fit everyone.
- A gap is an inconsistency, not proof of a lie. The wording must say so.
- No disorder names and no hints of one.
- Kind, never "gotcha".

## When does a gap count?

A gap is what someone **says** against what their **other answers show**. People are only
ever compared with themselves, never with a group.

For each theme in the Full version:

1. **Say:** at least 3 statements, clearly leaning one way.
2. **Show:** 8 linked questions spread through later chapters, where they choose or
   describe what they did. They are not told which theme a question belongs to.
3. **Count:** report a gap only if 7 or 8 of the 8 go against what they said.
   6 is shown as "leaning, but not sure". 5 or fewer is not settled.
4. **Prove:** show the statements and the 8 answers side by side.
5. **Ask:** "Which is closer to the truth?" The person has the last word.

Why 7 of 8: someone who picks at random would reach it 3.5% of the time per theme.
Over 12 themes that is still about 1 person in 3 with one false gap, so a gap is
always worded as "you said this, you chose that", never as proof.

This replaces two earlier rules based on group scores (see TESTS.md).

## The faces

Eight faces since 25 December 2026 (four before). The result is a pair: the **mask** (the face
someone describes) and the **soul** (the face they choose). That makes 64 pairs; in 8 of them
both match, and the person is "Unmasked".

| | Own view | Others' view matters |
|---|---|---|
| **Toward people, steers** | Firestarter (Flame) | Herald (Bell) |
| **Toward people, lets be** | Keeper (Harbor) | Shapeshifter (Mirror) |
| **Own space, steers** | Pathfinder (Compass) | Beacon (Lighthouse) |
| **Own space, lets be** | Stargazer (Moon) | Listener (Tide) |

New names since 27 December 2026. The old names are now each face's sign, and its picture.

- **How far apart:** no mask, thin mask (one line), half mask (two), full mask (all three), with a
  sentence on what each difference means.
- **Split lines:** if the two themes behind a line clearly point opposite ways, the line is even. If only
  one goes the other way, the results say so.
- **The faces page** (`en/#faces`): reached from the language page, the first page, the results, the
  tutorial and About. Hidden during the questions, so nobody checks a face while answering.
- **Toward people or own space:** closeness, and independent or devoted.
- **Steers or lets be:** conflict and control.
- **Own view or others' view:** approval and rejection.
- Each line: 6 statements for the mask, 16 choices for the soul.
- **Clear:** a lead of 8 choices (12 to 4), or statements averaging 3.67 or more, or 2.33 or less.
- **In the middle:** one extra round for that line only (8 choices, or 3 statements). Then:
  - a lead of 10 is clear, 4 to 9 is **light** ("Light Keeper"), less is **even** ("between Keeper and Shapeshifter").
  - for the 9 statements, 33 of 45 is clear, 30 is light (and the same on the other side).
- Never a second extra round. The other 6 themes add detail: honesty and drive.
- The long meaning of each face is its own section on the About page (`en/#faces`), apart from the disclaimer.
- The names are labels. No face is better, and they are not for matching people.

The report has five parts: where the story slips, what they did not say, who they keep
choosing, where the story holds, and what is not settled.

## Writing questions

Always say who the person is: a close friend, a coworker, a neighbor, a stranger. "Someone" alone
makes the honest answer "it depends". Mix the kinds within a theme. When a wording change could change
an answer, add it to `REWORDED` in `en/index.html`, so people are asked again.

## Languages

- The person picks a language at the start. It cannot change mid-test.
- Each language has its own text files, and its own review by native speakers.
- Situations are adapted to the culture, not translated word for word.
- Order: English, then Chinese, then others.

**Tutorial:** 7 short animated slides with an example result (`en/#tour`), opened from the language
page and the first page. It ends with the short disclaimers and a link to the full About page.

**Language page:** `index.html` is the first page. It lists the languages and has a short About in
each. Only English is open; Chinese is shown as not ready yet.

## Order of work

1. Agree this plan.
2. Quick version in English. **Built and tested: `en/index.html`.**
3. Full version in English. **Built, not yet tested on people.**
4. Try them on about 30 people and fix confusing questions.
5. Test on a few hundred people: reliability, and whether people can pick their own
   report over a stranger's.
6. Chinese, then other languages, each tested again.

## The falling blindfold

The blindfold loosens as the person moves through the test. The end is a screen of its own,
shown once when a test is finished, before the results. It can be watched again from the results.

- Full: the blindfold slips, falls off slowly, the soul glows, then the mask and soul appear.
- Quick: one corner lifts and a little light gets in, because Quick cannot show hidden sides.
- If the phone is set to reduce motion, the same steps show as still pictures.

## The picture to share

People can save a picture of their result. It is drawn on their device, shows the result but
no answers, and goes only where they send it. Choices: 6 themes, 6 borders, 3 shapes and an
optional name, which is not saved. Every picture carries the site address, "Beta. For curiosity,
not a medical test." and Sanila.N.K.

## Home screen

`manifest.webmanifest` and `icons/` let people put Unmask on their home screen. It opens in English,
full screen, and needs the internet.

## Later, not yet

- A middle version of about 90 questions.
- A friend answers about you, next to what you say and what you choose.
- A feedback button on each result.

## Sharing answers

Decided:

- At the start: a short notice that nothing is shared now, and that we ask once at the end.
- At the end: share or not. "No" is just as easy to press as "Yes", and nothing is pre-ticked.
- Anonymous only in the first releases. Sharing with a name may come later.
- No comparison with other people anywhere in the app.
- Say what happens to answers at the start, at the end, on the About page and under Your choices.
- People can change their decision at any time under Your choices.
- An undo button, in case they tapped by accident.

Proposed, to make undo real:

- After "Yes", wait 10 seconds before anything is sent. Undo in that time means it never left the phone.
- After sending, show a private delete code. An anonymous answer has no name on it,
  so the code is the only way to find and delete it later.

No own server is needed: a small hosted database can store shared answers.
The test itself always runs on the device and works without it.

## OPEN

- **Where shared answers are stored:** must be reachable from the countries we launch in,
  including mainland China, and follow their privacy laws. Check before collecting anything.
- **Other languages:** which ones after Chinese.

## Sources

- IPIP, public-domain question pool: https://ipip.ori.org/
- IPIP-NEO-120: Johnson (2014), https://doi.org/10.1016/j.jrp.2014.05.003
- Its structure in a large US sample: https://pmc.ncbi.nlm.nih.gov/articles/PMC7871748/
- IPIP Big Five markers in Chinese: https://pmc.ncbi.nlm.nih.gov/articles/PMC2851096/
