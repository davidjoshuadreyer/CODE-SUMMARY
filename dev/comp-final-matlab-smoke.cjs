// Use a local server at port 8873 or set COMP_FINAL_URL to the site root.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = new URL('comp139e/', process.env.COMP_FINAL_URL || 'http://127.0.0.1:8873/');
const key = {basics:'B',vectors:'D',plots:'A',functions:'C',logic:'C',loops:'B',matrices:'D',graphics:'A'};
const counts = [7,9,9,9,10,10,10,10];
async function test(browser, width) {
  const page = await browser.newPage({ viewport:{width,height:850}, reducedMotion:'reduce' });
  const errors = [];
  page.on('pageerror', err=>errors.push(err.message));
  page.on('response', r=>{ if (r.status()>=400) errors.push(r.url()); });
  await page.route('**/*',r=>new URL(r.request().url()).origin===base.origin?r.continue():r.abort());
  page.setDefaultTimeout(12000);
  const $ = selector => page.locator(selector);
  const visit = path => page.goto(new URL(path,base).href);
  const fits = async () => assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), page.url());
  const review = 'final-matlab.html';
  await visit(review);
  assert.equal(await $('#original').textContent(),'0 / 74 correct');
  const seen = [];
  for (const [i, [topic, answer]] of Object.entries(key).entries()) {
    if (i) await $('#topics a').nth(i).click();
    await $('#topics a[aria-current][href="#'+topic+'"]').waitFor();
    assert.equal(await $('#sheet li').count(), 3);
    assert((await $('.meta a').getAttribute('href')).endsWith('#'+topic));
    assert.equal(await $('#check').isDisabled(),true);
    if (!i) {
      await $('.choice').first().click();
      await $('#check').click();
      await $('.feedback.wrong').waitFor();
      await $('#retry').click();
    }
    await $('.choice').nth('ABCD'.indexOf(answer)).click();
    await $('#check').click();
    assert(await $('.feedback.right').isVisible(), topic);
    const links = await $('#drills a').evaluateAll(rows=>rows.map(a=>a.hash.slice(1)));
    assert.deepEqual(links,Array.from({length:counts[i]},(_,n)=>topic+'-'+(n+1)));
    seen.push(...links);
    await fits();
    if (process.env.COMP_PROOF_DIR && topic==='plots') {
      await page.screenshot({path:process.env.COMP_PROOF_DIR+'/review-'+width+'.png',fullPage:true});
    }
  }
  assert.deepEqual(seen, await page.evaluate(()=>window.matlabBank.map(q=>q.id)));
  await page.reload();
  assert.equal(await $('#checks').textContent(),'8 / 8 checks correct');
  assert.equal(await $('#original').textContent(),'0 / 74 correct');
  await $('#drills a').last().click();
  await $('#attempt').waitFor();
  assert.equal(new URL(page.url()).hash, '#graphics-10');
  await $('[name=response]').fill('4');
  await $('#check').click();
  await $('#result.success').waitFor();
  await page.goBack();
  await $('#drills .done').waitFor();
  assert.equal(await $('#original').textContent(),'1 / 74 correct');
  await $('#drills a').first().click();
  await $('#attempt').waitFor();
  await $('[data-action=reveal]').click();
  await page.goBack();
  await $('#drills .retry').waitFor();
  await $('.meta a').click();
  await $('html[data-ready]').waitFor();
  assert.deepEqual(await $('#sheet h3').evaluateAll(hs=>hs.map(h=>h.id)),Object.keys(key));
  await fits();
  await visit('final-practice.html?v=final-m2#C-10');
  await $('[data-act=reveal]').click();
  await $('.source [href="final-matlab.html#graphics"]').click();
  await $('#drills .done').waitFor();
  assert.equal(await $('#sheet h2').textContent(),'Graphics & fitting');
  await $('#papers a').first().click();
  await $('#sheet h2').waitFor();
  assert.equal(await $('#sheet h2').textContent(),'Interpolation');
  assert.deepEqual(errors,[]);
  console.log(width+'px · 8 checks, 74 drills, saved results, retries and cross-links passed');
  await page.close();
}
(async()=>{
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try { for (const width of [1280,360]) await test(browser,width); }
  finally { await browser.close(); }
})().catch(e=>{ console.error(e); process.exitCode=1; });
