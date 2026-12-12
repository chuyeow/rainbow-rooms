// Run with playwright-cli run-code --filename tests/game.js against the local game.
async page => {
  const context = await page.context().browser().newContext({
    viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true
  });
  const game = await context.newPage();
  const failures = [];
  game.on('pageerror', error => failures.push(error.message));
  const check = (ok, message) => { if (!ok) failures.push(message); };
  const state = () => game.evaluate(() => window.__MONO.game.state);
  const music = () => game.waitForFunction(() => {
    const sound = window.__MONO.Sound;
    return sound.ctx?.state === 'running' && !!sound.musicTimer;
  }, null, { timeout: 1500 }).then(() => true, () => false);
  const button = id => game.locator('#' + id);
  const press = key => game.keyboard.press(key);
  const open = () => game.goto(new URL('/?debug=1', page.url()).href);
  try {
    await open();
    await button('startBtn').tap();
    await button('pauseBtn').waitFor();
    check(await music(), 'Tap Play should start the music');
    for (const [width, height] of [[390, 844], [844, 390]]) {
      await game.setViewportSize({ width, height });
      const canvas = await button('game').boundingBox();
      for (const id of ['btnL', 'btnR', 'btnJ']) {
        const pad = await button(id).boundingBox();
        check(pad && pad.y >= canvas.y + canvas.height - 0.5 &&
          pad.y + pad.height <= height && pad.x >= 0 && pad.x + pad.width <= width,
          id + ' should stay below the game and on screen at ' + width);
      }
    }
    await press('p');
    check(await game.evaluate(() => !window.__MONO.Sound.musicTimer), 'Pause should stop scheduling music');
    await press('r');
    check(await state() === 'play' && await music(), 'Restart should resume music');
    await press('m');
    await press('p');
    await press('p');
    await game.waitForFunction(() => window.__MONO.Sound.musicMaster.gain.value < 0.01);
    check(await game.evaluate(() => window.__MONO.Sound.muted), 'Pause should preserve mute');
    await press('m');
    await press('p');
    await button('quitBtn').tap();
    await button('startBtn').tap();
    check(await music(), 'Quit while paused then Play should resume music');

    await game.setViewportSize({ width: 390, height: 844 });
    await game.evaluate(() => window.__MONO.finishRun());
    await button('winBtn').waitFor();
    const retry = await button('winBtn').boundingBox();
    const menu = await button('menuBtn').boundingBox();
    check(retry.y + retry.height <= menu.y || retry.x + retry.width <= menu.x,
      'Victory buttons should have separate tap targets');
    check(await game.evaluate(() => localStorage.getItem('mono-rooms.best.v3') === null),
      'Debug runs should leave the best time untouched');
    await button('menuBtn').focus();
    await press('Space');
    check(await state() === 'title', 'Space should activate a focused menu button');

    for (const key of ['Space', 'Enter']) {
      await open();
      await press(key);
      check(await state() === 'play', key + ' should start a run');
      await game.evaluate(() => { window.__MONO.startRun(); window.__MONO.finishRun(); });
      await button('winBtn').waitFor();
      await press(key);
      check(await state() === 'play', key + ' should replay after victory');
    }
    if (failures.length) throw new Error(failures.join('\n'));
    return 'Touch layout, music, records, victory and keyboard checks passed';
  } finally {
    await context.close();
  }
}
