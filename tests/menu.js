// Menu only. Start each mode and quit at spawn without replaying rooms.
async page => {
  const ctx = await page.context().browser().newContext({ hasTouch: true });
  const tab = await ctx.newPage();
  try {
    await tab.addInitScript(() => {
      localStorage.setItem('mono-rooms.best.v3', '125');
      localStorage.setItem('encore.best.v1', '75');
      localStorage.setItem('afterglow.best.v2', '32');
    });
    await tab.goto(new URL('/?debug=1', page.url()).href);
    const menu = tab.getByRole('group', { name: 'Choose a mode' });
    const classic = menu.getByRole('button', { name: /Classic/i });
    const glow = menu.getByRole('button', { name: /Afterglow/i });
    const encore = menu.getByRole('button', { name: /Encore/i });
    await tab.locator('#startBtn').waitFor();
    if (!await menu.isVisible()) throw Error('Missing mode chooser');
    for (const [card, count, time] of [[classic, 45, '02:05.0'], [glow, 15, '00:32.0'], [encore, 8, '01:15.0']]) {
      const text = (await card.innerText()).toLowerCase();
      if (await card.locator('.roomCount').textContent() !== count + ' rooms' || !text.includes(time)) {
        throw Error('Missing room count or best time on ' + text);
      }
    }
    for (const [width, height] of [[320, 568], [390, 844], [844, 390], [1440, 900]]) {
      await tab.setViewportSize({ width, height });
      const boxes = await Promise.all([classic, glow, encore].map(card => card.boundingBox()));
      for (const [a, b] of [[boxes[0], boxes[1]], [boxes[1], boxes[2]]]) {
        if (a.x + a.width > b.x && a.y + a.height > b.y) throw Error('Overlapping modes at ' + width);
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
    await tab.setViewportSize({ width: 390, height: 844 });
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
