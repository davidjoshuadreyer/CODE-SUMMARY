// Run after building offline.html. No web server is needed.
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const url = pathToFileURL(path.resolve(__dirname, '../../comp139e/final-code/offline.html'));
const outputs = {
  'basic.cpp': ['0','5'],
  'coordinates.cpp': ['0', '5', '3'],
  'tickets.cpp': ['12', '10', '22'],
  'grades.cpp': ['13 6.5 15']
};
const files = [
  'one_curve.m', 'curve_family.m', 'triangle.m', 'house.m', 'move_house.m', 'panels.m',
  ...Object.keys(outputs)
];
const source = name => path.join(__dirname, name);

function checkPackLinks() {
  const pack = new URL('COMP139E-Offline.zip', url);
  const version = createHash('sha256').update(readFileSync(pack)).digest('hex').slice(0, 12);
  for (const page of ['../final-practice.html', 'index.html']) {
    const location = new URL(page, url);
    const links = [...readFileSync(location, 'utf8').matchAll(/href="([^"]*COMP139E-Offline\.zip[^"]*)"/g)];
    assert.equal(links.length, 1, page);
    assert.equal(new URL(links[0][1], location).href, pack.href + '?v=' + version, page);
  }
  console.log('PASS both offline pack links match the ZIP version.');
}

function checkCpp() {
  const dir = mkdtempSync(path.join(tmpdir(), 'comp139e-coding-'));
  try {
    for (const [name, expected] of Object.entries(outputs)) {
      const executable = path.join(dir, path.basename(name, '.cpp'));
      execFileSync('clang++', ['-std=c++11', '-Wall', '-Wextra', '-pedantic', '-Werror',
        source(name), '-o', executable], { cwd: dir });
      const stdout = execFileSync(executable, { cwd: dir, encoding: 'utf8', timeout: 5000 });
      assert.deepEqual(stdout.replace(/\r?\n$/, '').split(/\r?\n/), expected, name);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  console.log('PASS four C++11 builds and expected outputs.');
}

function withoutFinalNewline(bytes) {
  if (bytes.at(-1) !== 10) return bytes;
  return bytes.subarray(0, bytes.at(-2) === 13 ? -2 : -1);
}

async function checkDownload(page, button, name) {
  const [download] = await Promise.all([page.waitForEvent('download'), button.click()]);
  assert.match(download.url(), /^blob:/);
  assert.equal(download.suggestedFilename(), name);
  assert.equal(await download.failure(), null);
  const saved = readFileSync(await download.path());
  assert.deepEqual(withoutFinalNewline(saved), withoutFinalNewline(readFileSync(source(name))),
    'Downloaded bytes differ for ' + name);
}

async function checkPage(browser, width, javaScriptEnabled) {
  const context = await browser.newContext({
    viewport: {width, height: 850}, offline: true, javaScriptEnabled,
    acceptDownloads: true, reducedMotion: 'reduce', serviceWorkers: 'block'
  });
  const errors = [];
  context.on('request', request => {
    if (/^https?:/i.test(request.url())) errors.push('Network request ' + request.url());
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    page.on('pageerror', err => errors.push(err.message));
    await page.goto(url.href);
    const ids = await page.locator('article').evaluateAll(nodes => nodes.map(node => node.id));
    assert.equal(ids.length, 8);
    assert.ok(ids.every(id => id.trim()), 'Missing article ID');
    assert.equal(new Set(ids).size, 8, 'Duplicate article ID');
    const blocks = page.locator('pre[data-file]');
    const names = await blocks.evaluateAll(nodes => nodes.map(node => node.dataset.file));
    assert.deepEqual(names.sort(), [...files].sort());
    for (const name of files) {
      const pre = page.locator(`pre[data-file="${name}"]`);
      assert.equal(await pre.textContent(), readFileSync(source(name), 'utf8').trimEnd(), name);
      if (!javaScriptEnabled) continue;
      const container = page.locator(`.source:has(> pre[data-file="${name}"])`);
      const save = container.locator('button[data-save]');
      assert.equal(await save.count(), 1, 'Save button for ' + name);
      assert.equal(await container.locator('[data-copy]').count(), 1, 'Copy button for ' + name);
      if (name === 'curve_family.m' || name === 'coordinates.cpp') {
        await checkDownload(page, save, name);
      }
    }
    assert.ok(await page.evaluate(() =>
      Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) <= innerWidth),
    'Horizontal overflow at ' + width + 'px');
    assert.deepEqual(errors, []);
    console.log(`PASS offline file, ${width}px, JavaScript ${javaScriptEnabled ? 'on' : 'off'}.`);
  } finally {
    await context.close();
  }
}

(async () => {
  checkPackLinks();
  checkCpp();
  const browser = await chromium.launch({channel:'chrome', headless:true});
  try {
    for (const width of [1280, 360]) {
      for (const enabled of [true, false]) await checkPage(browser, width, enabled);
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
