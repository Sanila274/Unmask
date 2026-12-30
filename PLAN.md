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
| Questions | 50 | Usually 160 to 240, about 200 on average, picked from the answers. Go deeper adds about 40 |
| Time (estimate, to be tested) | 5-8 minutes | 25-40 minutes, in 4 chapters |
| Result | Five trait scores in plain words | A mask and a soul, each with a main and a second face, and the gaps, blind spots and pulls |
| Contradictions | Only between opposite statements | Between saying and choosing |

Quick must not claim to find someone's hidden side. It only has self-ratings.

Full saves after every answer, so people can stop and come back.
Tired people answer carelessly, so longer is only better if they can take breaks.

### Full version, by chapter

1. **How you see yourself** (about 36): the same Big Five statements as Quick, so answers carry over. Five for each trait, and the
   other five only while they could still change the result.
2. **What you say matters to you** (about 55): 3 statements for each of 12 themes. Then pairs of descriptions ("Which sounds more like
   you?") and more statements, only for a line of the mask that is still open.
3. **What you choose** (48): 4 small situations on each theme, 2 close to home and 2 out in the world.
4. **Looking closer** (about 55): chosen from the answers, by the rules below.
5. **One more round** (only when more than two faces of the soul still fit, up to 30): people can skip it and see all their faces.

Under every option people tap **a bit** or **a lot**. "Neither fits" counts for neither side.

### How it decides what to ask (version 3, 30 December 2026)

Fixed rules on the person's own device. No AI, no learning while people use it. The same answers always lead
to the same questions and the same result.

**One yardstick:** after every answer, how likely is each side? "A lot" counts more than "a bit", and less from someone who says it all the
time. TESTS.md has the exact numbers, and `tests/rules.py` is a second copy of all rules.

**Screen first, then only confirm what is open:**

| What the answers show | What happens |
|---|---|
| A theme is 90% sure for one side, in both parts of life, from 6 answers on | **Clear.** Not asked again. |
| 65% sure for "one way at home, the other way outside" | **It depends.** Not asked again. |
| Five more answers in one direction could not settle it, 16 situations asked, or four times "Neither fits" | **Not settled**, or "leaning" from 70%. Stop. |
| Clear, but against what they said | **Three more statements.** It is only a slip if they still say it (22 of 30, the same average as 11 of 15). |
| A line of a face is still open | The next question goes to the line where an answer is most likely to change the main face or the first two. |
| Two lines or more are still under 80% at the end | **One more round.** |

The topic that needs most comes first, and the same topic does not come twice within three questions unless
nothing else is left. Someone who starts again first gets the questions that are not in their history.

**The pool** (543): 50 Big Five statements, 24 pairs, 141 statements and 328 situations. The six themes behind the faces have 24 situations and
12 statements each, the other ten have 16 and 6. Half of all situations are **close to home** (partner, family, friends, own time) and
half **out in the world** (work, school, neighbors, strangers).

**Versions.** The rules never change by themselves. When questions or rules change, raise `EDITION` in
`src/engine.js` and write down what changed. Real answers are used to check a version before the next one.

### Go deeper (optional, after the results)

About 40 more questions on four everyday themes: **worry**, **trust**, **acting fast**, **good enough**.
They follow the same rules as the other themes and do not change the mask or the soul.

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
2. **Show:** linked situations spread through the later chapters, where they choose or describe what they did.
   They are not told which theme a question belongs to.
3. **Settle:** the choices must be clear by the rules above, and point the other way.
4. **Check:** three more statements. If the person no longer clearly says it, it is not a slip.
5. **Prove:** show the statements and all the choices side by side.
6. **Ask:** "Which is closer to the truth?" The person has the last word.

The choices are judged the same way whether they agree with the person or not. Someone who picks at random gets a
clear theme 4% of the time, so a gap is always worded as "you said this, you chose that",
never as proof.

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

- **No mask, thin mask** (one line), **half mask** (two), **full mask** (all three), with a sentence on what each difference means.
- **Split lines:** if the two themes behind a line clearly point opposite ways, the results say that they pulled apart.
- **The faces page** (`en/#faces`): reached from the first page, the Me page, the results, the
  tutorial and About. Hidden during the questions, so nobody checks a face while answering.
- **Toward people or own space:** closeness, and independent or devoted.
- **Steers or lets be:** conflict and control.
- **Own view or others' view:** approval and rejection.
- **Main face:** the likelier side on all three lines.
- **Second face:** the same, with the least clear line turned the other way. Everyone has one. The results say how close it is.
- **More than two:** a line is clear from 80%. If a second line is not clear after the extra questions, four faces fit and all four
  are shown. If no line is clear, all eight. Most people get two; some people really have many.
- **How far apart** counts only lines that are clear on both sides. If mask and soul are the same two faces in another order, the
  results say so instead of calling it a mask.
- The other 6 themes add detail: honesty and drive.
- The long meaning of each face is its own section on the About page (`en/#faces`), apart from the disclaimer.
- The names are labels. No face is better, and they are not for matching people.

The report has six parts: where the story slips, where it depends, what they did not say, who they keep
choosing, where the story holds, and what is not settled.

## Writing questions

Always say who the person is: a close friend, a coworker, a neighbor, a stranger. "Someone" alone
makes the honest answer "it depends". Mix the kinds within a theme, and write as many for home as for the world outside. Both sides must
be answers a decent person could give: if most people would pick the same one, the question tells us little. When a wording change could change
an answer, add it to `REWORDED` in `src/engine.js`, so people are asked again. New questions go at the end of the list: their numbers must
never change, because saved answers use them.

## Languages

- The person picks a language at the start. It cannot change mid-test.
- Each language has its own text files, and its own review by native speakers.
- Situations are adapted to the culture, not translated word for word.
- Order: English, then Chinese, then others.

**Tutorial:** 8 short animated slides with an example result (`en/#tour`), opened from the first page and the
Me page. It ends with the short disclaimers and a link to the full About page.

**English only for now** (28 December 2026). The language button, the language page and all Chinese text were
taken out until another language is properly ready. `index.html` sends people straight to `en/`.

## The Me page

`en/#me`, from the button at the top of every page. It has the latest result or how far the person is, a history
of finished tests that can be opened again (for reading only) or removed, colors (auto, light, dark), text size,
animations, keeping answers on or off, a backup file to move to another phone, a new test, and delete everything
(with 10 seconds to undo).

There are no accounts, because there is no server. So there is no log out, and "delete everything" takes the place
of "delete account". History keeps the answers of each run, so that runs could be added together later.

## Order of work

1. Agree this plan.
2. Quick version in English. **Built and tested: `en/index.html`.**
3. Full version in English. **Built, now version 3 with a main and a second face, not yet tested on people.**
4. Try them on about 30 people and fix confusing questions.
5. Test on a few hundred people: which questions pull everyone one way, reliability, and whether people can pick their own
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
no answers, and goes only where they send it. The main face is large, the second one sits in its corner. Choices: 6 themes, 6 borders, 3 shapes and an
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
