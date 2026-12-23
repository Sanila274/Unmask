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

## OPEN

- **Comparisons:** "higher than most people" needs data from other people. Either use
  published data where it fits, or ask people to share anonymous answers.
- **Sharing answers for research:** if yes, it needs clear opt-in consent and a small server.
- **Other languages:** which ones after Chinese.

## Sources

- IPIP, public-domain question pool: https://ipip.ori.org/
- IPIP-NEO-120: Johnson (2014), https://doi.org/10.1016/j.jrp.2014.05.003
- Its structure in a large US sample: https://pmc.ncbi.nlm.nih.gov/articles/PMC7871748/
- IPIP Big Five markers in Chinese: https://pmc.ncbi.nlm.nih.gov/articles/PMC2851096/
