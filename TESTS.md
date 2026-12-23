# Test results

Run on 23 December 2026. To repeat: `python tests/validate.py path/to/big5.rda`

**Real data:** answers to the same 50 statements from adults on openpsychometrics.org,
taken from the CRAN package `frequency` 0.4.1. 15,735 rows, 15,637 used after dropping
73 impossible ages, 1 unanswered item and 24 people who gave one answer throughout.
The raw answers are not stored in this repo, only group totals (`tests/norms.json`).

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
high on imagination and 72% high on agreeableness. Results now compare with the group:
lowest 30%, middle 40%, highest 30%, with the likely error shown.

**2. The contradiction rule for the Full version.** It gave nearly everyone a gap.

| Rule | People told they have a gap by chance |
|---|---|
| First rule, real data, 5 comparisons, no true gap | 39% |
| First rule, simulated, 12 traits, no true gap | 72% |
| First rule, simulated, 12 traits, normal differences between saying and choosing | 99% |
| New rule, simulated, 12 traits | 5% |

The new rule needs a gap to be bigger than noise **and** unusual compared with how much
people normally differ. The price is that it misses smaller gaps. In simulation it finds
28% of gaps of 2 standard deviations and 71% of gaps of 3.

**3. Careless answers.** The first check caught no random clicking. A second check now
catches about 83% of simulated random clickers and flags about 2% of real people. It
catches only 39% of people who start clicking randomly halfway through.

## Not tested yet

- The result descriptions. Nobody has checked whether people recognise themselves.
- The new Full version chapters, which are not written yet.
- Any language except English.
- The comparison group is people who chose an online test, about 43% in the US. It does
  not stand for everyone, and is a poor fit for China.
- The data source states no licence. Check before any commercial launch.
