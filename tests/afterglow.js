// Play the chapter via keyboard at a deterministic 120 Hz, without debug access.
async page => {
  const ctx = await page.context().browser().newContext();
  const tab = await ctx.newPage();
  const errors = [];
  tab.on('pageerror', e => errors.push(e.message));
  try {
    await tab.addInitScript(() => {
      let now = 10;
      window.requestAnimationFrame = fn => window.frame = fn;
      window.step = ticks => {
        now += ticks * 1000 / 120 + 0.000001;
        window.frame(now);
      };
    });
    await tab.goto(new URL('/', page.url()).href);
    const result = await tab.evaluate(() => {
      step(0);
      const start = document.querySelector('#afterBtn');
      if (!start?.offsetWidth) throw Error('Afterglow missing on title screen');
      start.click();
      const key = (code, down) => dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', {code}));
      function wait(ticks) {
        while (ticks > 0) {
          step(Math.min(10, ticks));
          ticks -= 10;
        }
      }
      function cross(direction, run) {
        key(direction, true);
        wait(run);
        key('Space', true);
        wait(76);
        key('Space', false);
        key(direction, false);
        wait(240);
      }
      function climb(direction, steps, exitDirection) {
        key(direction, true);
        wait(steps);
        key(direction, false);
        if (direction !== exitDirection) wait(14);
        key(exitDirection, true);
        if (direction !== exitDirection) wait(5);
        key('Space', true);
        wait(135);
        key('Space', false);
        key(exitDirection, false);
      }
      const right = 'ArrowRight', left = 'ArrowLeft';
      const rooms = [
        () => { cross(right, 55); climb(left, 45, left); },
        () => { cross(right, 48); climb(left, 40, right); },
        () => { cross(right, 76); key(right, true); wait(145); key(right, false); },
        () => { cross(left, 76); key(left, true); wait(145); key(left, false); },
        () => { cross(right, 84); climb(left, 38, right); }
      ];
      for (const [i, play] of rooms.entries()) {
        wait(15);
        play();
        if (document.querySelector('#pauseBtn').offsetWidth) throw Error('Stuck in room ' + (i + 1));
        wait(120);
      }
      if (!document.querySelector('#winBtn').offsetWidth) throw Error('Victory missing');
      if (localStorage.getItem('mono-rooms.best.v3')) throw Error('Classic score changed');
      return Number(localStorage.getItem('afterglow.best.v1'));
    });
    if (!result || errors.length) throw Error('Afterglow score or runtime failure ' + errors.join(', '));
    await tab.goto(new URL('/?chapter=afterglow&room=2&debug=1', page.url()).href);
    await tab.evaluate(() => {
      const { game, teleport, die } = window.__MONO;
      const glow = () => game.level.glow;
      step(0);
      teleport(game.level.exit.x, 460);
      step(3);
      if (game.state !== 'play' || glow().lit) throw Error('Door opened before the switch');
      dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' }));
      for (let i = 0; i < 9; i++) step(10);
      if (!glow().path.length || !glow().ball || glow().lit) throw Error('Missing star drop');
      for (let i = 0; i < 12; i++) step(10);
      if (glow().lit || !glow().ball) throw Error('Missed star should retry');
      die();
      for (let i = 0; i < 10; i++) step(10);
      if (glow().path.length || glow().ball || glow().lit) throw Error('Respawn left stale trail');
    });
    if (errors.length) throw Error(errors.join(', '));
    return { cleared: 5, seconds: result, errors };
  } finally {
    await ctx.close();
  }
}
