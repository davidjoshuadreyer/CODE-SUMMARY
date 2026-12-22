// Serve the repository root on port 8873 or set COMP_FINAL_URL to the site base URL.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const url = new URL('comp139e/final-practice.html', process.env.COMP_FINAL_URL || 'http://127.0.0.1:8873/');

async function test(page) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route => new URL(route.request().url()).origin === url.origin
    ? route.continue() : route.abort());
  page.setDefaultTimeout(10000);
  const $ = selector => page.locator(selector);
  const act = name => $(`[data-act="${name}"]`).click();
  const format = name => $(`[data-format="${name}"]:visible`).first().click();
  const fits = async () => assert.ok(await page.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth), `Overflow on ${page.url()}`);
  const scores = async (paper, expected) => {
    await page.goto(url.href + '#' + paper + '-review');
    await $('.scores').waitFor();
    assert.deepEqual(await $('.scores strong').allTextContents(), expected, page.url());
    await fits();
  };
  const print = () => page.evaluate(() => {
    window.dispatchEvent(new Event('beforeprint'));
    const text = document.querySelector('#printout').textContent;
    window.dispatchEvent(new Event('afterprint'));
    return text;
  });

  for (const [paper, width, key] of [['C', 375, 'C'], ['A', 320, 'B'], ['B', 1280, 'A']]) {
    await page.setViewportSize({width, height: 850});
    const short = n => url.href + '#' + paper + '-' + n + '-short';
    const draft = n => `My response for Paper ${paper}, question ${n}`;
    await scores(paper, ['0 / 19', '0 / 4', '0 / 15']);
    await page.goto(short(18));
    await $('#draft').waitFor();
    const prompts = await page.evaluate(id => window.compRecall[id].map(q =>
      q.prompt.replaceAll('`', '')), paper);

    for (const n of [18, 19]) {
      await $('#draft').waitFor();
      assert.equal(await $('.prompt').textContent(), prompts[n - 18]);
      assert.equal(await $('.choice').count(), 0);
      assert.equal(await $('#draft').inputValue(), '');
      assert.equal(await $('.feedback').count(), 0);
      await fits();
      await $('#draft').fill(draft(n));
      await act('reveal');
      await $('.feedback').waitFor();
      assert.equal(await $('[data-tick]').count(), 2);
      for (const box of await $('[data-tick]').all()) await box.check();
      assert.equal(await $('#ticks').textContent(), '2 / 2');
      await fits();
      await act('next');
    }
    assert.equal(new URL(page.url()).hash, '#' + paper + '-20');
    await scores(paper, ['0 / 17', '4 / 4', '0 / 4', '0 / 15']);

    // Reload both short-answer links and check that each has its own saved work.
    for (const n of [19, 18]) {
      await page.goto(short(n));
      await page.reload();
      assert.equal(await $('#draft').inputValue(), draft(n));
      assert.equal(await $('#ticks').textContent(), '2 / 2');
    }
    const blank = await print();
    for (const prompt of prompts) assert.ok(blank.includes(prompt), `Missing print prompt on ${paper}`);
    assert.ok(!blank.includes(draft(18)) && !blank.includes(draft(19)));

    // The choice response must survive toggling without replacing the written work.
    await format('mc');
    assert.equal(await $('.choice input:checked').count(), 0);
    await $('.choice').nth('ABCD'.indexOf(key)).click();
    await act('check');
    await $('.feedback.right').waitFor();
    await page.reload();
    assert.equal(await $('.choice.right b').textContent(), key);
    await format('short');
    assert.equal(await $('#draft').inputValue(), draft(18));
    assert.equal(await $('#ticks').textContent(), '2 / 2');
    await scores(paper, ['0 / 17', '4 / 4', '0 / 4', '0 / 15']);
    await page.goto(short(18));
    await format('mc');
    assert.equal(await $('.choice.right b').textContent(), key);
    await scores(paper, ['1 / 19', '0 / 4', '0 / 15']);
    console.log(`PASS Paper ${paper}, ${width}px, testing and UML in both formats, saved drafts, scores and print.`);
  }
  assert.deepEqual(errors, []);
}

(async () => {
  const browser = await chromium.launch({channel: 'chrome', headless: true});
  try {
    await test(await browser.newPage({reducedMotion: 'reduce', serviceWorkers: 'block'}));
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
