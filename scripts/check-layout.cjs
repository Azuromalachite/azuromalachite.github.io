// Browser checks against Jekyll output. External requests are blocked.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve('_site');
const server = http.createServer((req, res) => {
  let file = path.join(root, decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  if (!file.startsWith(root + path.sep) && file !== root) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404).end(); return; }
  res.setHeader('Content-Type', { '.css': 'text/css', '.js': 'text/javascript', '.html': 'text/html' }[path.extname(file)] || 'application/octet-stream');
  res.end(fs.readFileSync(file));
});
(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin === origin) return route.continue();
      // Theme assets use the production absolute URL; serve the built copy locally.
      if (url.hostname === 'azuromalachite.github.io') {
        const response = await page.request.get(origin + url.pathname + url.search);
        return route.fulfill({ response });
      }
      return route.abort();
    });
    await page.goto(origin);
    for (const width of [320, 390, 600, 612, 860, 900, 1100, 1101, 1440, 1766]) {
      await page.setViewportSize({ width, height: 1000 });
      const metrics = await page.evaluate(() => ({
        edges: [...document.querySelectorAll('.section-heading h2, .practice-row h3, .work > div')].map(el => el.getBoundingClientRect().left),
        overflow: document.documentElement.scrollWidth > innerWidth
      }));
      assert.equal(metrics.edges.length, 9);
      assert.ok(Math.max(...metrics.edges) - Math.min(...metrics.edges) < 1, `${width}px: rail drift ${metrics.edges}`);
      assert.equal(metrics.overflow, false, `${width}px: horizontal overflow`);
      console.log(`${width}px: heading, practice and publication content share one rail`);
    }
    for (const route of ['/', '/research/', '/natural-history/', '/art-biodesign/', '/teaching/', '/blog/', '/cv/', '/publications/']) {
      await page.goto(origin + route);
      assert.equal(await page.locator('script[src*="mathjax"], script[src*="polyfill"]').count(), 0, route);
      assert.ok(await page.locator('footer a[href$="/publications/"]').count(), `Missing footer route: ${route}`);
      assert.equal(await page.locator('nav a[href$="/publications/"]').count(), 0, route);
      assert.equal(await page.locator('link[media="print"]').count(), 1, route);
    }
    assert.equal(await page.locator('.print-authors:visible').count(), 0);
    assert.ok((await page.locator('body').evaluate(el => getComputedStyle(el).fontFamily)).includes('sans-serif'), 'Theme CSS must load before print checks');
    // Print copies avoid browser differences when printing closed details, without JS.
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('#main').evaluate(el => getComputedStyle(el).opacity), '1', 'Print must not capture the theme fade-in');
    assert.equal(await page.locator('.print-authors:visible').count(), 5);
    assert.equal(await page.locator('.publication-authors:visible, .sidebar:visible, .masthead:visible, .page__footer:visible').count(), 0);
    for (const link of await page.locator('a[href^="https://doi.org/"]').all()) {
      const doi = await link.evaluate(el => ({ href: el.href, printed: getComputedStyle(el, '::after').content }));
      assert.ok(doi.printed.includes(doi.href), `DOI missing in print: ${doi.href}`);
    }
    fs.mkdirSync('local/layout-check', { recursive: true });
    await page.pdf({ path: 'local/layout-check/publications.pdf', format: 'A4', preferCSSPageSize: true });
    await page.screenshot({ path: 'local/layout-check/publications-print.png', fullPage: true });
    await page.emulateMedia({ media: 'screen' });
    await page.goto(origin);
    for (const width of [390, 612, 1440, 1766]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.screenshot({ path: `local/layout-check/home-${width}.png`, fullPage: true });
    }
    for (const slug of ['teaching', 'natural-history', 'art-biodesign', 'cv']) {
      await page.goto(origin + '/' + slug + '/');
      assert.equal(await page.locator('h1').count(), 1, slug);
      assert.equal(await page.locator('.site-nav a[aria-current="page"]').getAttribute('href'), '/' + slug + '/');
      for (const link of await page.locator('.editorial-index a').all()) {
        const target = await link.getAttribute('href');
        assert.equal(await page.locator(target).count(), 1, `${slug}: broken section link ${target}`);
      }
      for (const width of [320, 390, 612, 900, 1440, 1766]) {
        await page.setViewportSize({ width, height: 1000 });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${slug} ${width}px: overflow`);
        if (width > 600) {
          const edges = await page.locator('.editorial-copy').evaluateAll(els => els.map(el => el.getBoundingClientRect().left));
          assert.ok(Math.max(...edges) - Math.min(...edges) < 1, `${slug}: section rail drift`);
        }
        if ([390, 1440].includes(width)) await page.screenshot({ path: `local/layout-check/${slug}-${width}.png`, fullPage: true });
      }
      await page.setViewportSize({ width: 390, height: 1000 });
      const menu = page.locator('.menu-toggle');
      await menu.click();
      assert.equal(await menu.getAttribute('aria-expanded'), 'true');
      await page.keyboard.press('Escape');
      assert.equal(await menu.getAttribute('aria-expanded'), 'false');
      assert.equal(await menu.evaluate(el => el === document.activeElement), true);
      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('.site-header:visible, .site-footer:visible, .editorial-index:visible').count(), 0);
      assert.equal(await page.locator('.editorial-section:visible').count(), await page.locator('.editorial-section').count());
      await page.pdf({ path: `local/layout-check/${slug}.pdf`, format: 'A4', preferCSSPageSize: true });
      await page.setViewportSize({ width: 794, height: 1123 });
      await page.screenshot({ path: `local/layout-check/${slug}-print.png`, fullPage: true });
      await page.emulateMedia({ media: 'screen' });
    }
    await page.goto(origin + '/blog/');
    assert.equal(await page.locator('.site-nav a[aria-current="page"]').getAttribute('href'), '/blog/');
    const posts = await page.locator('.blog-list a').evaluateAll(els => els.map(el => new URL(el.href).pathname));
    assert.ok(posts.length > 0, 'Blog index lists no posts');
    for (const route of ['/blog/', ...posts]) {
      await page.goto(origin + route);
      assert.equal(await page.locator('h1').count(), 1, route);
      for (const link of await page.locator('.note-ref a, .blog-note-back').all()) {
        const target = await link.getAttribute('href');
        assert.equal(await page.locator(target).count(), 1, `${route}: broken note link ${target}`);
      }
      const name = route === '/blog/' ? 'blog' : 'blog-' + route.split('/').filter(Boolean).pop();
      for (const width of [320, 390, 612, 900, 1440, 1766]) {
        await page.setViewportSize({ width, height: 1000 });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${route} ${width}px: overflow`);
        if (width > 600) {
          const edges = await page.locator('.editorial-copy').evaluateAll(els => els.map(el => el.getBoundingClientRect().left));
          assert.ok(Math.max(...edges) - Math.min(...edges) < 1, `${route}: section rail drift`);
        }
        if ([390, 1440].includes(width)) await page.screenshot({ path: `local/layout-check/${name}-${width}.png`, fullPage: true });
      }
    }
    // The independent feature uses a static HTML shell and a same-origin JSON download.
    const feature = origin + '/features/colabfold-agents/';
    await page.goto(feature);
    await page.waitForSelector('html.ready');
    assert.equal(await page.locator('#decoderRows tr').count(), 106);
    assert.equal(await page.locator('#matrix .bad').count(), 23);
    for (const width of [320, 390, 768, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      assert.ok(await page.evaluate(() => {
        const grid = document.querySelector('#matrix');
        return grid.scrollWidth <= grid.clientWidth + 1 &&
          document.documentElement.scrollWidth <= innerWidth;
      }), 'Feature overflow at ' + width);
    }
    const chapters = await page.locator('main > section[id]').evaluateAll(nodes => nodes.map(n => n.id));
    assert.equal(chapters.length, 8);
    assert.deepEqual(await page.locator('main > nav a').evaluateAll(nodes => nodes.map(n => n.hash.slice(1))), chapters);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('#pairOptions button').last().click();
    assert.match(await page.locator('#pairTotal').innerText(), /4,950 pairs/);
    assert.equal(await page.locator('#pairsDemo rect').count(), 4950);
    assert.equal(await page.locator('#ledgerDots circle[fill="#2445f5"]').count(), 66);
    assert.equal(await page.locator('#ledgerDots circle[fill="#cf166a"]').count(), 13);
    assert.equal(await page.locator('#papertrail li:visible').count(), 1);
    assert.equal(await page.locator('#pickGrid button').count(), 28);
    for (const length of [200,207,240,272,420,520,1400]) {
      await page.locator('#pickGrid button[value="' + length + '"]').click();
    }
    await page.locator('#compare').click();
    assert.equal(await page.locator('#results div').count(), 7);
    assert.equal(await page.locator('#results .stop').count(), 3);
    assert.match(await page.locator('#results').innerText(), /Unknown/);
    await page.locator('#clearPicks').click();
    assert.ok(await page.locator('#compare').isDisabled());
    for (const [index, count] of [[4,2], [16,4], [8,5]]) {
      await page.locator('#probe').evaluate((el, i) => {
        el.value = i;
        el.dispatchEvent(new Event('input'));
      }, index);
      assert.equal(await page.locator('#failurePath circle').count(), count);
      assert.equal(await page.locator('#matrix i.inspect').count(), 5);
    }
    for (const disclosure of await page.locator('details.more').all()) {
      const summary = disclosure.locator(':scope > summary');
      await summary.click();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await summary.click();
    }
    for (let i = 0; i < 3; i++) await page.locator('#nextStep').click();
    assert.equal(await page.locator('#papertrail .active').getAttribute('data-step'), '4');
    assert.ok(await page.locator('#nextStep').isDisabled());
    await page.locator('#prevStep').click();
    assert.equal(await page.locator('#papertrail .active').getAttribute('data-step'), '3');
    await page.locator('#evidenceOptions button').last().click();
    assert.match(await page.locator('#evidenceAnswer').innerText(), /Still open/);
    await page.locator('#fix button').last().click();
    assert.equal(await page.locator('#matrix .bad').count(), 0);
    await page.locator('#jump').click();
    assert.match(await page.locator('#record').innerText(), /C344/);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.ok(await page.locator('#play').isHidden());
    await page.setViewportSize({ width: 640, height: 900 });
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.cover').evaluate(e => getComputedStyle(e).display), 'grid');
    const reader = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
    await reader.goto(feature);
    assert.equal(await reader.locator('nav a').count(), 8);
    const copy = await reader.locator('main').innerText();
    assert.match(copy, /82 of 105/);
    assert.match(copy, /21 distinct later posts/);
    assert.equal(await reader.locator('#papertrail li').count(), 4);
    assert.match(copy, /4,950 pairs/);
    assert.match(copy, /Still open/);
    await reader.close();
    console.log('Print authors, visible DOIs, footer routes, MathJax gating, navigation and blog pages passed.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => server.close());
