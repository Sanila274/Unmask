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
- Logo idea: a brain, a soul and a blindfold. Drafts are in `brand/`, not final.
- No AI inside the app. Scoring is fixed rules, run on the person's own device.

## Two versions

| | Quick | Full |
|---|---|---|
| Purpose | Big Five check | The whole test |
| Questions | 50 | About 220 |
| Time (estimate, to be tested) | 5-8 minutes | 40-50 minutes, in chapters |
| Result | Five trait scores in plain words | Traits, gaps, blind spots, pulls |
| Can claim contradictions | No | Yes |

Quick must not claim to find someone's hidden side. It only has self-ratings.

Full saves after every answer, so people can stop and come back.
Tired people answer carelessly, so longer is only better if they can take breaks.

### Full version, by chapter

1. **How you see yourself** (about 116): the IPIP-NEO-120, a public-domain Big Five
   questionnaire with 30 smaller traits. Its four "Liberalism" questions are left
   out: they ask about politics, which this test does not need.
2. **What you would do** (about 40): everyday situations with no obvious right answer.
3. **What you have done** (about 24): specific past behaviour, not opinions.
4. **What you want** (about 40): first what they say they want in people, then
   choices between realistic people with trade-offs.

Chapters 2 to 4 are new. They are unproven until tested.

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

Two scores always differ a little by chance. A gap is only reported if it is
bigger than the measurement noise:

    noise = sqrt(2 - r1 - r2)      (scores in standard deviations)
    report the gap if difference > 1.645 * noise

`r1` and `r2` are the reliabilities of the two scores. If both are 0.80, noise is
0.63, so the gap must be larger than about 1.04 standard deviations.

The real reliabilities come from pilot data. Until then, reports are marked as a trial.

## Languages

- The person picks a language at the start. It cannot change mid-test.
- Each language has its own text files, its own review by native speakers, and its
  own score comparisons.
- Scores are not compared between languages until testing shows that is fair.
- Situations are adapted to the culture, not translated word for word.
- Order: English, then Chinese, then others.

## Order of work

1. Agree this plan.
2. Quick version in English.
3. Write chapters 2 to 4 in English.
4. Try them on about 30 people and fix confusing questions.
5. Test on a few hundred people: reliability, and whether people can pick their own
   report over a stranger's.
6. Chinese, then other languages, each tested again.

## The falling blindfold

Decided: the blindfold in the logo loosens as the person moves through the test.

- Full: a little looser after each chapter, and it falls when the results open.
- Quick (suggested): it only lifts at one corner, because Quick cannot show hidden sides.
- If the phone is set to reduce motion, show still pictures instead.

## Sharing answers

Decided:

- At the start: a short notice that nothing is shared now, and that we ask once at the end.
- At the end: share or not. "No" is just as easy to press as "Yes", and nothing is pre-ticked.
- People may share anonymously, or with their name if they want.
- An undo button, in case they tapped by accident.

Proposed, to make undo real:

- After "Yes", wait 10 seconds before anything is sent. Undo in that time means it never left the phone.
- After sending, show a private delete code. An anonymous answer has no name on it,
  so the code is the only way to find and delete it later.

No own server is needed: a small hosted database can store shared answers.
The test itself always runs on the device and works without it.

## OPEN

- **Name sharing:** suggested for later, not the first release. A name next to
  personality answers is much more sensitive if it leaks, and comparisons do not need it.
- **Who sees comparisons:** everyone, or only people who share. Suggested: everyone,
  so nobody feels pushed into sharing. The app can carry a small table of group averages.
- **Where shared answers are stored:** must be reachable from the countries we launch in,
  including mainland China, and follow their privacy laws. Check before collecting anything.
- **Other languages:** which ones after Chinese.

## Sources

- IPIP, public-domain question pool: https://ipip.ori.org/
- IPIP-NEO-120: Johnson (2014), https://doi.org/10.1016/j.jrp.2014.05.003
- Its structure in a large US sample: https://pmc.ncbi.nlm.nih.gov/articles/PMC7871748/
- IPIP Big Five markers in Chinese: https://pmc.ncbi.nlm.nih.gov/articles/PMC2851096/
