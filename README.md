# Unmask
Unmask.   For souls in disguise.


A personality test for adults. English, with a Quick (50 questions) and a Full version (about 200 to 240, chosen from the person's
answers, plus an optional part called Go deeper), in `en/index.html`.
It runs in the browser, needs no server, and sends no answers anywhere.

- `PLAN.md`: what we are building and what is decided
- `TESTS.md`: what was tested, what failed and what changed
- `tests/`: the checks. `simulate.js` runs made-up people through the app's own rules, `check_rules.py` compares the app with
  a second copy of the rules (`rules.py`), `validate.py` and `real_answers.py` use public answers from real people

## Changing the face pictures

They are in `en/img/`, one file for each face, named after its sign: `flame.svg`, `bell.svg`, `harbor.svg`, `mirror.svg`,
`compass.svg`, `lighthouse.svg`, `moon.svg`, `tide.svg`. They are first drafts.
Square pictures work best, with the subject in the middle, because "between" results show
only the middle half. To use PNG or JPG files, also change `.svg` in the `pic` function in `en/index.html`.

Sanila.N.K.
