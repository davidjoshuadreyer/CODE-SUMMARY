// Serve the repository root on port 8873 or set COMP_FINAL_URL to the site base URL.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const url = new URL('comp139e/final-practice.html#C-1', process.env.COMP_FINAL_URL || 'http://127.0.0.1:8873/');
const choices = [
  'D', 'BCF', 'ACE', 'B', 'E', 'A', 'E', 'BDF', 'C', 'F', 'A', 'D', 'B',
  'ACE', 'D', 'F', 'CEF', 'C', 'B'
];
const blanks = [
  ['linspace', '201', 'on', '2', 'cos', 'axis'],
  ['function', 'n', 'total', 'length', '>=', 'k'],
  ['vector', 'std', 'push_back', 'insert', 'pop_back', 'size', 'at'],
  ['12', '55', '16', '49', '7', '80']
];

async function test(page) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route => new URL(route.request().url()).origin === url.origin
    ? route.continue() : route.abort());
  page.setDefaultTimeout(6000);
  const $ = selector => page.locator(selector);
  const act = name => $(`[data-act="${name}"]`).click();
  const choose = letter => $('.choice').nth('ABCDEF'.indexOf(letter)).click();
  const fields = $('#sheet [data-blank]');
  const fits = async () => assert.ok(await page.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth), `Overflow on ${page.url()}`);
  const enter = async n => {
    assert.equal(new URL(page.url()).hash, `#C-${n}`);
    assert.equal(await $('.feedback').count(), 0);
    await fits();
  };
  const next = async () => {
    assert.ok(await $('.feedback .source').isVisible(), page.url());
    await fits();
    await act('next');
  };

  await page.goto(url.href);
  assert.equal(await $('[data-paper=C]').getAttribute('aria-pressed'), 'true');
  for (const [i, answer] of choices.entries()) {
    await enter(i + 1);
    const type = answer.length > 1 ? 'checkbox' : 'radio';
    assert.equal(await $(`.choice input[type=${type}]`).count(), await $('.choice').count());
    if (i === 1) {
      await choose('C');
      await page.reload();
      assert.ok(await $('.choice input').nth(2).isChecked());
      await act('check');
      assert.ok(await $('.feedback.wrong').isVisible());
      await act('retry');
      assert.equal(await $('.choice :checked').count(), 0);
    }
    // Matching a set of choices must be independent of selection order.
    for (const letter of [...answer].reverse()) await choose(letter);
    await act('check');
    assert.ok(await $('.feedback.right').isVisible(), page.url());
    assert.equal((await $('.choice.right b').allTextContents()).join(''), answer);
    await next();
  }

  for (const [i, answers] of blanks.entries()) {
    await enter(20 + i);
    assert.equal(await fields.count(), answers.length);
    if (i === 0) {
      await fields.first().fill(answers[0]);
      await page.reload();
      assert.equal(await fields.first().inputValue(), answers[0]);
      for (let j = 1; j < answers.length; ++j) await fields.nth(j).fill('wrong');
      await act('check');
      assert.match(await $('.feedback').textContent(), /1 \/ 6 fields/);
      assert.equal(await $('.field-answers li').count(), 6);
      await fits();
      await act('retry');
      assert.equal(await fields.first().inputValue(), '');
    }
    for (const [j, value] of answers.entries()) await fields.nth(j).fill(value);
    await act('check');
    assert.ok(await $('.feedback.right').isVisible(), page.url());
    assert.ok((await $('.feedback').textContent()).includes(`${answers.length} / ${answers.length} fields`));
    await next();
  }
  assert.equal(await $('#progress').textContent(), '23 of 26 attempted');

  for (const n of [24, 25, 26]) {
    await enter(n);
    if (n === 25) assert.ok(await $('#sheet figure svg').isVisible());
    if (n === 26) assert.ok(await $('#pad').isVisible());
    await $('#onPaper').check();
    await act('reveal');
    const model = $('.feedback.long > pre');
    assert.ok(await model.isVisible());
    if (n === 24) assert.match(await model.textContent(), /class Force3D : public Force2D/);
    if (n === 25) assert.match(await model.textContent(), /k\s*\*\s*cos\(x\)/);
    if (n === 26) {
      assert.deepEqual(await $('.uml-box b').allTextContents(), ['Customer', 'Account']);
      assert.deepEqual(await $('.association span').allTextContents(), ['1', '0..*']);
    }
    for (const box of await $('[data-tick]').all()) await box.check();
    await page.reload();
    assert.equal(await $('#ticks').textContent(), '5 / 5');
    await next();
  }

  await fits();
  await page.setViewportSize({width: 1280, height: 850});
  await page.reload();
  assert.equal(new URL(page.url()).hash, '#C-review');
  assert.equal(await $('#progress').textContent(), '26 of 26 attempted');
  assert.deepEqual(await $('.scores strong').allTextContents(), ['19 / 19', '4 / 4', '15 / 15']);
  assert.match(await $('.scores').textContent(), /25 \/ 25 fields correct/);
  assert.equal(await $('.row.right').count(), 23);
  await fits();
  assert.deepEqual(errors, []);
  console.log('PASS COMP Paper C, 19 choice questions, 25 fields, 15 self-checks, reload, scoring and phone layout.');
}

(async () => {
  const browser = await chromium.launch({channel: 'chrome', headless: true});
  try {
    await test(await browser.newPage({
      viewport: {width: 375, height: 812}, reducedMotion: 'reduce', serviceWorkers: 'block'
    }));
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
