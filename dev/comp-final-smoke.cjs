// Serve the repository root on port 8873 or set COMP_FINAL_URL to the site base URL.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const url = new URL('comp139e/final-practice.html', process.env.COMP_FINAL_URL || 'http://127.0.0.1:8873/');
const keys = {
  A: [...'CADBCCADBADBBBDACBD', '.*', '4', 'const', '11'],
  B: [...'BDACABDCCADBACADBAC', 'end', 'axis', '->', '5']
};

async function test(page) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route => new URL(route.request().url()).origin === url.origin
    ? route.continue() : route.abort());
  page.setDefaultTimeout(6000);
  const $ = selector => page.locator(selector);
  const act = name => $(`[data-act="${name}"]`).click();
  const choose = letter => $('.choice').nth('ABCD'.indexOf(letter)).click();
  const progress = async n => assert.equal(await $('#progress').textContent(), `${n} of 26 attempted`);
  const scores = async (mc, blanks, ticks) => assert.deepEqual(await $('.scores strong').allTextContents(),
    [`${mc} / 19`, `${blanks} / 4`, `${ticks} / 15`]);
  const fits = async () => assert.ok(await page.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth), `Overflow on ${page.url()}`);
  const current = async i => assert.equal(await $('#numbers [aria-current]').getAttribute('data-go'), String(i));

  // A draft is scored on review. A reveal earns no credit and by itself is not an attempt.
  await page.goto(url.href+'#A-1');
  await fits();
  assert.ok(await $('[data-act=check]').isDisabled());
  await act('hint');
  assert.ok(await $('#hint').isVisible());
  await choose('A');
  await act('check');
  assert.ok(await $('.feedback.wrong').isVisible());
  await act('next');
  await act('reveal');
  assert.ok(await $('.feedback.seen').isVisible());
  await act('next');
  await choose('D');
  await progress(2);
  await $('#review').click();
  await page.reload();
  await scores(1, 0, 0);
  assert.deepEqual(await $('.weight').allTextContents(), ['Programming questions · 60%', 'Coding · 40%']);
  assert.doesNotMatch(await $('.scores').textContent(), /of 60 points/);
  assert.match(await $('#sheet').textContent(), /20 auto-marked questions pending/);
  await page.getByRole('button', { name: 'First unanswered' }).click();
  await current(3);
  await $('#review').click();
  await page.getByRole('button', { name: 'Review mistakes' }).click();
  await current(0);

  for (const [paper, answers] of Object.entries(keys)) {
    await page.setViewportSize({width: paper === 'A' ? 375 : 320, height: 812});
    assert.equal(await $(`[data-paper="${paper}"]`).getAttribute('aria-pressed'), 'true');
    for (const [i, answer] of answers.entries()) {
      await current(i);
      if (paper === 'A' && i < 3) await act('retry');
      assert.equal(await $('.feedback').count(), 0);
      await fits();
      if (i < 19) {
        await choose(answer);
        await act('check');
        assert.equal(await $('.choice.right b').textContent(), answer);
      } else {
        if (i === 19) {
          await $('#blank').fill('wrong');
          await $('#blank').press('Enter');
          assert.ok(await $('.feedback.wrong').isVisible());
          await act('retry');
        }
        await $('#blank').fill(` ${answer} `);
        await $('#blank').press('Enter');
      }
      assert.ok(await $('.feedback.right').isVisible(), `${paper} Q${i+1}`);
      assert.ok((await $('.feedback p').textContent()).length > 10);
      assert.ok(await $('.feedback .source').isVisible());
      await fits();
      await act('next');
    }
    await progress(23);
    for (let i = 23; i < 26; ++i) {
      await current(i);
      assert.equal(await $('.feedback').count(), 0);
      if (i === 23) {
        await $('#draft').fill('vector<Shape*> draft');
        await page.reload();
        assert.equal(await $('#draft').inputValue(), 'vector<Shape*> draft');
      } else if (i === 24) {
        await $('#onPaper').check();
      } else {
        await $('#pad').evaluate(el => el.scrollIntoView({block: 'center'}));
        const {x,y,width,height} = await $('#pad').boundingBox();
        await page.mouse.move(x+width/3, y+height/3);
        await page.mouse.down();
        await page.mouse.move(x+width/2, y+height/2, {steps: 4});
        await page.mouse.up();
        await $('[data-act=undo]:enabled').waitFor();
        await progress(26);
        const stroke = await $('#pad path').getAttribute('d');
        assert.match(stroke, /L/);
        await page.reload();
        assert.equal(await $('#pad path').getAttribute('d'), stroke);
        await act('undo');
        assert.equal(await $('#pad path').count(), 0);
        await progress(25);
        await $('#draft').fill('Diagram on paper');
      }
      await act('reveal');
      const solutions=await $('.feedback.long > pre').all();
      assert.equal(solutions.length, paper==='B' && i===24 ? 2 : 1);
      for (const block of solutions) assert.ok(await block.isVisible());
      assert.equal(await $('.feedback ol li').count(), 3);
      if (i === 24) {
        assert.equal(await $('figure svg').count(), paper==='A'?1:2);
        assert.ok(await $('figure svg').first().isVisible());
      }
      if (i === 25) assert.equal(await $('.uml-box').count(), paper === 'A' ? 2 : 3);
      for (const box of await $('[data-tick]').all()) await box.check();
      await act('hide');
      await page.reload();
      await act('reveal');
      assert.equal(await $('#ticks').textContent(), '5 / 5');
      await fits();
      await act('next');
    }
    await progress(26);
    await scores(19, 4, 15);
    assert.equal(await $('.weight').count(), 2);
    assert.equal(await $('.row.right').count(), 23);
    await fits();
    if (paper === 'A') await act('other');
  }

  await page.setViewportSize({width: 1280, height: 850});
  await $('#reset').click();
  await $('#confirm [value=cancel]').click();
  await scores(19, 4, 15);
  await $('#reset').click();
  await $('#confirm [value=yes]').click();
  await $('#sheet .choices').waitFor();
  await page.reload();
  await progress(0);
  assert.equal(await $('#numbers .empty').count(), 26);
  await $('[data-paper=A]').click();
  await $('#review').click();
  await scores(19, 4, 15);
  await $('#about').click();
  await $('#forecast a[href="#B-25"]').click();
  await $('#numbers [aria-current][data-go="24"]').waitFor();
  assert.equal(await $('.prompt').textContent().then(t=>t.startsWith('Without running')),true);
  await page.goto(new URL('final-code/index.html',url).href);
  await page.waitForSelector('html[data-ready]');
  assert.equal(await $('.reference .listing').count(),9);
  assert.equal(await $('.reference figure').count(),4);
  for (const width of [320,375,768,1200]) {
    await page.setViewportSize({width,height:812});
    await fits();
  }
  await page.goto(new URL('../index.html#course/comp139e/practice',url).href);
  await $('a[href="comp139e/final-practice.html"]').first().waitFor();
  assert.ok(await $('a[href="comp139e/final-code/index.html"]').count()>=2);
  assert.deepEqual(errors, []);
  console.log('PASS both COMP finals, 46 objective answers, 30 self-checks, sketches, scoring, reload, reset and phone widths.');
}

(async () => {
  const browser = await chromium.launch({channel: 'chrome', headless: true});
  try {
    await test(await browser.newPage({reducedMotion: 'reduce', serviceWorkers: 'block'}));
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
