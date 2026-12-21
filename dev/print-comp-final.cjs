// From repo root, serve on port 8873 and run with Playwright and Chrome installed.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const dir = path.resolve(__dirname,'../comp139e/final-code');
const base = process.env.COMP_FINAL_URL || 'http://127.0.0.1:8873/';
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {
    const page=await browser.newPage({ viewport:{width:816,height:1056} });
    page.on('pageerror',console.error);
    await page.goto(new URL('comp139e/final-code/index.html',base).href);
    await page.waitForSelector('html[data-ready]',{timeout:10000});
    await page.emulateMedia({media:'print'});
    const measurements=await page.locator('.leaf').evaluateAll(nodes=>nodes.map(el=>{
      const foot=el.querySelector('.foot');
      const bounds=node=>node.getBoundingClientRect();
      return [el.id, Math.round(bounds(el).bottom-bounds(foot).bottom),
        Math.round(bounds(foot).top-bounds(foot.previousElementSibling).bottom),
        [...el.querySelectorAll('pre')].filter(p=>p.scrollWidth>p.clientWidth+1).map(p=>p.textContent.slice(0,24))];
    }));
    console.log('Space below and above footers and any wide code lines',measurements);
    if (process.env.COMP_PROOF_DIR) {
      for(const [id] of measurements) await page.locator('#'+id).screenshot({path:path.join(process.env.COMP_PROOF_DIR,id+'.png')});
    }
    assert.equal(measurements.length,12);
    for (const [id,bottom,above,wide] of measurements) {
      assert.ok(bottom>=30 && above>=5,id+' vertical overflow');
      assert.deepEqual(wide,[],id+' line overflow');
    }
    for (const [css,name] of [['only-crib','multiple-choice'],['only-pack','written-reference']]) {
      await page.evaluate(css=>document.body.className=css,css);
      await page.pdf({path:path.join(dir,name+'.pdf'),printBackground:true,preferCSSPageSize:true});
      if (process.argv.includes('--sheet-only')) {
        console.log('Built the two-sided sheet.');
        return;
      }
    }
    const sources=await page.locator('.tools a').evaluateAll(rows=>rows.map(a=>a.getAttribute('href')));
    assert.equal(sources.length,9);
    execFileSync('zip',['-q','-X','comp139e-examples.zip','written-reference.pdf',...sources],{cwd:dir});
    console.log('Built the two-sided sheet, written guide and source bundle.');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
