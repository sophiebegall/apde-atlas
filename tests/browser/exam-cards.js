// Browser regression check: serve this repo at http://127.0.0.1:8781.
// Pass this async function to Playwright CLI run-code.
async (page) => {
  const check = (condition, message) => { if (!condition) throw new Error(message); };
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.route('**/*', route => route.continue());
  await page.goto('http://127.0.0.1:8781');
  const cards = page.locator('#cards-view');
  const flip = cards.locator('.card-reveal');
  const answer = cards.locator('.card-answer');
  const results = [];
  const noOverflow = async label => check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label + ': page overflow');
  check(await cards.isVisible(), 'Flashcards are not the initial view');
  check(await cards.locator('select').count() === 0, 'Dropdown must be removed');
  check(await cards.locator('#card-bubbles button').count() === 6, 'Expected six navigation bubbles');
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (let i = 1; i <= 6; i++) {
      await cards.locator('#card-bubbles [data-card-goto="Q' + i + '"]').click();
      check(await answer.isHidden(), 'Changing filter must hide answer');
      check(await flip.getAttribute('aria-expanded') === 'false', 'Hidden answer has wrong ARIA state');
      check(await cards.locator('.prev').isDisabled() === (i === 1), 'Wrong Previous boundary');
      check(await cards.locator('.next').isDisabled() === (i === 6), 'Wrong Next boundary');
      await flip.click();
      check(await answer.isVisible(), 'Answer was not revealed');
      check(await flip.getAttribute('aria-expanded') === 'true', 'Revealed answer has wrong ARIA state');
      check(await answer.locator('h3').count() === 3, 'Missing statement/proof/notes sections');
      check(await answer.locator('.sv-proof-box > ol > li').count() >= 4, 'Incomplete proof structure');
      check(await cards.locator('.card-source').isVisible(), 'Source missing');
      check(await answer.locator('.katex').count() > 5, 'Math did not render');
      check(await answer.locator('.katex-error').count() === 0, 'Math rendering error');
      const rawMath = await answer.evaluate(el => {
        const clone = el.cloneNode(true);
        clone.querySelectorAll('.katex').forEach(k => k.remove());
        return /\\\(|\\\[/.test(clone.textContent);
      });
      check(!rawMath, 'Unrendered math delimiters on Q' + i);
      for (const summary of await answer.locator('summary').all()) await summary.click();
      await noOverflow('Q' + i + ' at ' + width);
      await flip.click();
      check(await answer.isHidden(), 'Hide answer failed');
      results.push('Q' + i + ' at ' + width + 'px');
    }
    await cards.locator('#card-bubbles [data-card-goto="Q1"]').click();
    check(await cards.locator('.prev').isDisabled(), 'First card must disable Previous');
    for (let i = 1; i <= 6; i++) {
      check((await cards.locator('article > small').textContent()).startsWith('Q' + i + ' ·'), 'Wrong deck order');
      await flip.click();
      if (i < 6) {
        await cards.locator('.next').click();
        check(await answer.isHidden(), 'Next must reset revealed state');
      }
    }
    check(await cards.locator('.next').isDisabled(), 'Last card must disable Next');
    await cards.locator('.prev').click();
    check((await cards.locator('article > small').textContent()).startsWith('Q5 ·'), 'Previous failed');
  }
  await cards.locator('.atlas-toggle').click();
  for (let i = 0; i < 6; i++) await cards.locator('.next').click();
  check(await cards.locator('.card-source').isHidden(), 'Atlas fallback retained exam source');
  await flip.click();
  check((await answer.textContent()).trim().length > 20, 'Atlas fallback answer missing');
  check(await answer.locator('.sv-proof-box').count() === 0, 'Atlas fallback was mislabeled as exam proof');
  for (const [tab, view] of [['#hole-tab','#rabbit-hole-view'],['#arena-tab','#battle-arena-view'],['#map-tab','#exam-map-view'],['#cards-tab','#cards-view']]) {
    await page.locator(tab).click();
    check(await page.locator(view).isVisible(), 'Broken view: ' + view);
    check(await page.locator(tab).getAttribute('aria-pressed') === 'true', 'Wrong selected tab state');
  }
  await page.locator('#about').click();
  check((await page.locator('#source-content').textContent()).includes('30 October–4 December 2026'), 'About sources not updated');
  await page.locator('#close-dialog').click();
  await cards.locator('#card-bubbles [data-card-goto="Q1"]').click();
  await page.setViewportSize({width: 1440, height: 900});
  check(errors.length === 0, 'Browser errors: ' + errors.join('\n'));
  return {passed: results, bubbles: 6, navigation: 'passed', atlasFallback: 'passed', otherViews: 'passed', browserErrors: errors};
}
