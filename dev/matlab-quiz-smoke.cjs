// Run against a local static server, e.g. MATLAB_TEST_URL=http://127.0.0.1:8765
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const url = new URL('comp139e/matlab-quiz.html', process.env.MATLAB_TEST_URL || 'http://127.0.0.1:8765/');

// Independently worked answers in source order. Letters denote options, numbers are typed verbatim.
const key = {
  basics:    ['D', 'C', 'A', 'B', 'C', 'B', 'A'],
  vectors:   ['E', 'A', 'D', 'C', 'BDFG', 'A', 'B', 'A', 'C'],
  plots:     ['B', 'D', 'B', 'C', 'A', 'B', 'A', 'A', 'B'],
  functions: ['5', 'D', 'C', 'B', 'A', 'D', 'C', 'A', 'D'],
  logic:     ['A', '3.500', 'A', '2', '3', 'B', 'C', '1', '1', '1'],
  loops:     ['B', 'A', 'D', 'D', 'B', '3', 'C', 'B', 'C', 'B'],
  matrices:  ['B', '16', 'B', '-3', 'A', 'B', 'D', 'B', 'B', '103'],
  graphics:  ['C', '7.50', 'B', 'A', 'A', 'A', 'C', '11 35', 'D', '4']
};
const items = Object.entries(key).flatMap(([topic, entries]) =>
  entries.map((answer, i) => ({ id: `${topic}-${i + 1}`, answer })));

async function test(page) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => new URL(route.request().url()).origin === url.origin
    ? route.continue() : route.abort());
  page.setDefaultTimeout(5000);
  const $ = selector => page.locator(selector);
  const action = name => $(`#sheet [data-action="${name}"]`).click();
  const choose = letter => $('.choice').nth(letter.charCodeAt(0) - 65).click();
  const fits = async id => assert.ok(await page.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth), `Page overflow at ${id}`);
  const wrong = async () => {
    await $('#check').click();
    assert.ok(await $('#result.wrong').isVisible());
    assert.ok(await $('#solution').isHidden());
  };

  await page.goto(url.href);
  assert.deepEqual(await page.evaluate(() => window.matlabBank.map(q => q.id)), items.map(q => q.id));
  assert.equal(await $('[role="timer"], #timer').count(), 0);
  assert.ok(await $('#check').isDisabled());
  await action('hint');
  assert.ok(await $('#hint').isVisible());
  await choose('A');
  await wrong();
  await action('next');
  await action('bookmark');
  await action('reveal');
  await page.reload();
  assert.equal(await $('[data-action="bookmark"]').getAttribute('aria-pressed'), 'true');
  assert.ok(await $('#solution').isVisible());
  assert.equal(await $('#totals progress').getAttribute('value'), '0');
  assert.equal(await $('#tools [data-action="review"] .count').textContent(), '2');
  await action('retry');
  assert.ok(await $('#solution').isHidden());
  await $('#tools [data-action="review"]').click();
  assert.equal(await $('.numbers [data-go]').count(), 2);
  assert.equal(await $('input:checked').count(), 0);
  await action('exit');

  await page.setViewportSize({ width: 375, height: 812 });
  for (const { id, answer } of items) {
    assert.equal(await $('[aria-current="step"]').getAttribute('data-go'), id);
    assert.ok(await $('#solution').isHidden(), id);
    if (id === 'matrices-10') await $('.ml-ascii summary').click();
    await fits(id);
    const choice = /^[A-Z]+$/.test(answer);
    if (choice) {
      // Select in reverse order to verify that a multi-select answer is a set.
      for (const letter of [...answer].reverse()) {
        await choose(letter);
        if (answer.length > 1 && letter === answer.at(-1)) await wrong();
      }
    } else {
      const input = $('input[name="response"]');
      if (answer.includes('.')) {
        await input.fill(String(Number(answer)));
        await wrong();
        assert.match(await $('#result').textContent(), /decimal places/i);
      }
      await input.fill(answer);
    }
    await $('#check').click();
    if (id === 'basics-1') await page.reload();
    assert.equal(await $('#result').textContent(), 'Correct', id);
    assert.ok(await $('#solution').isVisible(), id);
    assert.ok(await $('#solution ol li').count() >= 2, id);
    const shown = await $(choice ? '.answer b' : '.answer code').allTextContents();
    assert.equal(shown.join(''), answer, id);
    await fits(id);
    await action('next');
  }
  assert.equal(await $('.breakdown .correct').count(), 74);
  assert.equal(await $('#totals progress').getAttribute('value'), '74');
  await fits('summary');
  await $('#toggle').click();
  assert.ok(await $('#tools [data-action="review"]').isDisabled());
  await $('#tools [data-action="saved"]').click();
  assert.equal(await $('[aria-current="step"]').getAttribute('data-go'), 'basics-2');
  assert.deepEqual(errors, []);
  console.log('PASS all 74 MATLAB questions, hints, retries, reveal, bookmarks, persistence and mobile layout.');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    await test(await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' }));
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
