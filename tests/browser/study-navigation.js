async (page) => {
  const check = (v,m) => { if (!v) throw new Error(m); };
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if(m.type() === 'error') errors.push(m.text()); });
  await page.route('**/*', route => route.continue());
  await page.goto('http://127.0.0.1:8781');
  const cards = page.locator('#cards-view');
  check(await cards.locator('.card-explore').count() === 0, 'Separate Explore block must be removed');
  check(await cards.locator('[data-card-goto]').count() >= 6, 'Six direct-navigation bubbles are missing');
  for (const width of [1440,390]) {
    await page.setViewportSize({width,height:900});
    await page.locator('#cards-tab').click();
    for (let n=1;n<=6;n++) {
      await page.locator(`#card-bubbles [data-card-goto="Q${n}"]`).click();
      check(await page.locator(`#card-bubbles [data-card-goto="Q${n}"]`).getAttribute('aria-current') === 'true','Bubble selection missing');
      check((await cards.locator('article > small').textContent()).startsWith('Q'+n+' ·'),'Wrong selected card');
      await cards.locator('.card-reveal').click();
      check(await cards.locator('.card-answer').isVisible(),'Reveal failed');
      const title = await cards.locator('h2').textContent();
      check(await cards.locator('.sv-part').nth(0).locator('a.rh-link').count() > 0, 'Statement needs inline concept links');
      check(await cards.locator('.sv-proof-box a.rh-link').count() > 0, 'Proof needs inline concept links');
      check(await cards.locator('.katex a.rh-link').count() === 0, 'Concept links must not alter formulas');
      for (const link of await cards.locator('a.rh-link').all()) {
        check(await link.evaluate(a => window.CT_HOLE.has(a.dataset.studyId)), 'Inline link target missing');
        check((await link.evaluate(a => getComputedStyle(a).textDecorationLine)).includes('underline'), 'Concept link is not underlined');
      }
      const inline = cards.locator('.sv-proof-box a.rh-link').last();
      const inlineId = await inline.getAttribute('id');
      const destination = await inline.getAttribute('data-study-id');
      await inline.focus(); await page.keyboard.press('Enter');
      check(await page.evaluate(() => window.CT_HOLE.current()) === destination, 'Inline link opened wrong room');
      check(await page.locator('#rabbit-hole-view').isVisible(),'Rabbit-hole jump failed');
      await page.locator('#study-back').click();
      check(await cards.locator('h2').textContent() === title,'Return lost card');
      check(await cards.locator('.card-answer').isVisible(),'Return lost revealed answer');
      await page.waitForFunction(id => document.activeElement.id === id, inlineId);
      await cards.locator('[data-study-kind="problem"]').first().click();
      check(await page.locator('#practice-view').isVisible(),'Problem jump failed');
      check(await page.locator('#practice-view .practice-problem[open]').count() === 1,'Wrong targeted problem');
      const problem = page.locator('#practice-view .practice-problem[open]');
      check(await problem.locator('.practice-solution').getAttribute('open') === null,'Solution must start hidden');
      await problem.locator('.practice-solution > summary').click();
      await problem.locator('[data-study-kind="hole"]').first().click();
      await page.locator('#study-back').click();
      check(await problem.locator('.practice-solution').getAttribute('open') !== null,'Nested return lost solution state');
      await page.locator('#study-back').click();
      check(await cards.locator('h2').textContent() === title,'Nested return lost original card');
      check(await cards.locator('.card-answer').isVisible(),'Nested return lost original reveal');
    }
    await page.locator('#practice-tab').click();
    check(await page.locator('#study-back').isHidden(),'Top tab must clear old back path');
    await page.locator('[data-practice-filter="all"]').click();
    check(await page.locator('.practice-problem').count()===11,'Expected 11 source-grounded problems');
    for(const problem of await page.locator('.practice-problem').all()) {
      if(await problem.getAttribute('open')===null) await problem.locator(':scope > summary').click();
      for (const detail of await problem.locator('details').all()) {
        if(await detail.getAttribute('open')===null) await detail.locator(':scope > summary').click();
      }
      check(await problem.locator('.katex').count()>0,'Problem math missing');
      check(await problem.locator('.katex-error').count()===0,'Problem math error');
      const raw = await problem.evaluate(el => {const c=el.cloneNode(true);c.querySelectorAll('.katex').forEach(n=>n.remove());return /\\\(|\\\[/.test(c.textContent);});
      check(!raw,'Unrendered problem TeX');
      check(await problem.locator('a[href^="sources/"]').count()===1,'Source page link missing');
    }
    check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Page overflow');
    await page.locator('[data-practice-filter="laplace"]').click();
    check(await page.locator('.practice-problem').count()===3,'Laplace filter wrong');
    await page.locator('[data-practice-filter="wave"]').click();
    check(await page.locator('.practice-problem').count()===8,'Wave filter wrong');
  }
  await page.locator('#cards-tab').click();
  await page.locator('#card-bubbles [data-card-goto="Q1"]').focus();
  await page.keyboard.press('Tab'); await page.keyboard.press('Enter');
  check((await cards.locator('article > small').textContent()).startsWith('Q2 ·'),'Keyboard bubble navigation failed');
  check(errors.length===0,errors.join('\n'));
  return {bubbles:'passed',crossViewReturn:'passed',problems:11,viewports:[1440,390],keyboard:'passed',browserErrors:errors};
}
