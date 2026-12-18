// Run with Playwright on NODE_PATH. Optional SCREEN_DIR retains the local previews.
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const root = pathToFileURL(path.resolve(__dirname,'..') + '/').href;

(async()=>{
  const browser = await chromium.launch({channel:'chrome',headless:true,timeout:15000});
  try {
    const page = await browser.newPage({viewport:{width:1240,height:960}});
    const errors = [];
    page.setDefaultTimeout(6000);
    page.on('pageerror',e=>errors.push(e.message));
    await page.route(/^https?:/,r=>r.abort());
    const $ = s=>page.locator(s);
    const click = s=>$(s).first().click();
    const capture = async name => {
      if(process.env.SCREEN_DIR) await page.screenshot({path:path.join(process.env.SCREEN_DIR,name+'.png'),fullPage:true});
    };
    const checkWidth = async ()=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,page.url());
    await page.goto(root+'index.html#course/engr290');
    const link = 'a[href="engr290/final-practice.html"]';
    await $(link).first().waitFor();
    await $('a[href="engr290/final-practice.html#c1"]').first().waitFor();
    assert(await page.evaluate(()=>window.TESSELATE_CATALOG.resources.some(r=>r.url==='engr290/final-practice.html' && r.referenceIds.every(id=>window.TESSELATE_CATALOG.references.some(x=>x.id===id)))));
    await click(link);
    await $('#paper svg').waitFor();
    await capture('practice');
    await click('#clock');
    await page.waitForFunction(()=>document.getElementById('time').textContent!=='3:00:00');
    await click('#clock');
    await click('#notes');
    await $('#scratch').fill('Test answer with <tag> and a unit. 45 kJ');
    await click('#done');
    await page.reload();
    assert(await $('#done').isChecked());
    assert.match(await $('#scratch').inputValue(),/45 kJ$/);
    await click('#next');
    assert.equal(await $('#scratch').inputValue(),'');
    await click('#alternate a');
    await page.waitForSelector('#page:text("Extra")');
    await click('#notes');
    await $('#scratch').fill('Heat out');
    await page.reload();
    assert.equal(await $('#scratch').inputValue(),'Heat out');
    assert(await $('#done').isHidden());
    await click('#solve');
    assert.match(await $('#solution').innerText(),/233/);
    assert.equal(await $('#solution .katex-error').count(),0);
    await click('#prev');
    assert.equal(await $('#scratch').inputValue(),'');
    await click('#prev');
    assert.match(await $('#scratch').inputValue(),/45 kJ$/);
    for (const paper of ['a','b','c']) {
      await click('[data-set="'+paper+'"]');
      if(paper!=='a')assert.equal(await $('#scratch').inputValue(),'');
      const size=paper==='c'?2:5;
      assert.equal(await $('#numbers button').count(),size);
      if(paper==='c')assert.equal(await $('#time').innerText(),'1:12:00');
      for(let n=1;n<=size;n++){
        const id = paper+n;
        assert.equal(await $('#paper .prompt').count(),1);
        assert.equal(await $('#paper .marks').innerText(),'(20)');
        assert.equal(await $('#paper .prompt li').count(),({c1:4,c2:2})[id]||3);
        assert.equal(await $('#paper figure svg').count(),1);
        assert.equal(await $('#solution').innerText(),'');
        assert(await $('#solution').isHidden());
        assert(page.url().endsWith('#'+id),page.url());
        await capture('paper-'+id);
        if(process.env.SCREEN_DIR)await page.pdf({path:path.join(process.env.SCREEN_DIR,id+'.pdf'),preferCSSPageSize:true});
        await click('#tables');
        assert(await $('#allData table').first().isVisible());
        await click('#closeRows');
        if(paper==='c'){
          assert.match(await $('#guideHeading').innerText(),/hint 5/i);
          assert.equal(await $('#shortSheet').getAttribute('href'),'final-paper-c.pdf');
          assert.equal(await $('#question .station').count(),n===1?6:4);
          await click('#openHint');
          assert.equal(await $('.hint-case a').first().getAttribute('href'),'#'+id);
          await click('#toggleChecks');
          assert.match(await $('.hint-case').first().innerText(),n===1?/0.551 m/:/54.32%/);
          await page.keyboard.press('Escape');
          await click('#showEstimates');
          assert.match(await $('#estimateGroups h3').first().innerText(),/^Q5/);
          assert.equal(await $('#estimateGroups [aria-current]').getAttribute('href'),'#'+id);
          await page.keyboard.press('Escape');
          await click('#givenBlock [data-symbols]');
          assert.match(await $('#symbolContent').innerText(),n===1?/ideal exhaust/i:/Carnot/);
          await page.keyboard.press('Escape');
          await click('#exam');
          assert(await $('#givenBlock').isHidden());
          assert.equal(await $('#rows table').count(),n===1?3:2);
          await click('#guided');
          await click('#notes');
          assert.equal(await $('#scratch').inputValue(),'');
          await $('#scratch').fill('Rankine '+n);
          await page.reload();
          assert.equal(await $('#scratch').inputValue(),'Rankine '+n);
        }
        await click('#solve');
        assert(await $('#solution .katex').count()>=6);
        assert.equal(await $('.katex-error').count(),0);
        if (['a3','a5','b1'].includes(id)) await capture('solution-'+id);
        for (const width of [320,390,768]){
          await page.setViewportSize({width,height:844});
          await checkWidth();
          if(width===390 && id==='a1')await capture('small-solution');
        }
        await click('#solve');
        await page.setViewportSize({width:390,height:844});
        if(id==='a1'||id==='a5')await capture('mobile-'+id);
        await $('#done').check();
        await click('#next');
        await page.setViewportSize({width:1240,height:960});
      }
      assert.match(await $('#summary h2').innerText(),new RegExp(size+' of '+size+' complete'));
      assert(await $('#attempt').isHidden());
    }
    await click('#again');
    await click('#confirm [value="cancel"]');
    assert(await $('#summary').isVisible());
    await click('#again');
    await click('#confirm [value="reset"]');
    assert.equal(await $('#done').isChecked(),false);
    await click('[data-set=a]');
    await click('[data-page="1"]');
    assert.match(await $('#scratch').inputValue(),/45 kJ$/);
    await click('#theme');
    await capture('theme');
    await click('#info');
    assert(await $('#details[open]').isVisible());
    await page.keyboard.press('Escape');
    await page.goto(root+'engr290/final-practice.html#b4');
    assert.match(await $('#qtitle').innerText(),/Paper B · Question 4/);
    await page.evaluate(()=>{
      const k='tesselate.engr290.written-final.v1', s=JSON.parse(localStorage.getItem(k));
      s.b.started=Date.now()-11000000;
      localStorage.setItem(k,JSON.stringify(s));
    });
    await page.reload();
    assert.match(await $('#notice').innerText(),/Time is up/);
    assert.deepEqual(errors,[]);
    console.log('PASS ENGR 290 dashboard, 12 single-question pages and extra compressor, solutions, diagrams, tables, mobile widths, timing, saved work and reset.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
