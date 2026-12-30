# Unmask
Unmask.   For souls in disguise.


A personality test for adults. English, with a Quick (50 questions) and a Full version (usually 160 to 240, chosen from the person's
answers, plus an optional part called Go deeper), in `en/index.html`. The Full version ends with a mask and a soul, each with a main and
a second face.
It runs in the browser, needs no server, and sends no answers anywhere.

- `PLAN.md`: what we are building and what is decided
- `TESTS.md`: what was tested, what failed and what changed
- `src/`: the parts the page is made of. Change them there, then run `python3 src/build.py`, which writes `en/index.html`.
  `themes.js` and `faces.js` hold the questions and texts, `engine.js` the rules, `app.js` and `page.html` the pages
- `tests/`: the checks. `simulate.js` runs made-up people with every possible pair of mask and soul through the page's own rules,
  `strange.js` careless ones and the same person twice, `check_rules.py` compares the page with a second copy of the rules (`rules.py`),
  `validate.py` and `real_answers.py` use public answers from real people

## Changing the face pictures

They are in `en/img/`, one file for each face, named after its sign: `flame.svg`, `bell.svg`, `harbor.svg`, `mirror.svg`,
`compass.svg`, `lighthouse.svg`, `moon.svg`, `tide.svg`. They are first drafts.
Square pictures work best, with the subject in the middle and nothing important in the lower right corner, because the second face sits
there. To use PNG or JPG files, also change `.svg` in the `src` function in `src/app.js`.

Sanila.N.K.
