// Menu only. Start each mode and quit at spawn without replaying rooms.
async page => {
  const ctx = await page.context().browser().newContext({ hasTouch: true });
  const tab = await ctx.newPage();
  try {
    await tab.addInitScript(() => {
      localStorage.setItem('mono-rooms.best.v3', '125');
      localStorage.setItem('orbit.best.v1', '52');
      localStorage.setItem('encore.best.v1', '75');
      localStorage.setItem('afterglow.best.v2', '32');
    });
    await tab.goto(new URL('/?debug=1', page.url()).href);
    const menu = tab.getByRole('group', { name: 'Choose a mode' });
    const classic = menu.getByRole('button', { name: /Classic/i });
    const glow = menu.getByRole('button', { name: /Afterglow/i });
    const encore = menu.getByRole('button', { name: /Encore/i });
    const orbit = menu.getByRole('button', { name: /Orbit/i });
    await tab.locator('#startBtn').waitFor();
    if (!await menu.isVisible()) throw Error('Missing mode chooser');
    for (const [card, count, time] of [[classic, 45, '02:05.0'], [glow, 15, '00:32.0'], [encore, 8, '01:15.0'], [orbit, 8, '00:52.0']]) {
      const text = (await card.innerText()).toLowerCase();
      if (await card.locator('.roomCount').textContent() !== count + ' rooms' || !text.includes(time)) {
        throw Error('Missing room count or best time on ' + text);
      }
    }
    for (const [width, height] of [[320, 568], [390, 844], [568, 320], [844, 390], [1440, 900]]) {
      await tab.setViewportSize({ width, height });
      const wrapped = await tab.locator('.modeStats span').evaluateAll(labels =>
        labels.some(el => el.offsetHeight > parseFloat(getComputedStyle(el).fontSize) * 2));
      if (wrapped) throw Error('Wrapped mode label at ' + width);
      const boxes = await Promise.all([classic, glow, encore, orbit].map(card => card.boundingBox()));
      for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1)) {
        if (a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height) throw Error('Overlapping modes at ' + width);
      }
      for (const box of boxes) {
        if (box.x < 0 || box.y < 0 || box.x + box.width > width || box.y + box.height > height) {
          throw Error('Clipped mode at ' + width);
        }
      }
    }
    async function quitFrom(name) {
      await tab.locator('#quitBtn').waitFor();
      if (await tab.evaluate(() => window.__MONO.game.def.name) !== name) throw Error('Expected ' + name);
      await tab.locator('#quitBtn').click();
      await menu.waitFor();
    }
    await classic.focus();
    await tab.keyboard.press('ArrowRight');
    await tab.keyboard.press('Enter');
    await quitFrom('Turn Back');
    await glow.focus();
    await tab.keyboard.press('ArrowRight');
    await tab.keyboard.press('Enter');
    await quitFrom('Split Bill');
    await encore.focus();
    await tab.keyboard.press('ArrowRight');
    await tab.keyboard.press('Enter');
    await quitFrom('First Light');
    await tab.setViewportSize({ width: 390, height: 844 });
    await orbit.tap();
    await quitFrom('First Light');
    await encore.tap();
    await quitFrom('Split Bill');
    await classic.tap();
    await quitFrom('Dawn');
    await glow.tap();
    await quitFrom('Turn Back');
    return 'Mode labels, scores, layout, keyboard, touch and return to menu passed';
  } finally {
    await ctx.close();
  }
}
