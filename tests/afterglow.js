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
    await tab.addInitScript(() => localStorage.setItem('afterglow.best.v1', '12'));
    await tab.goto(new URL('/', page.url()).href);
    const result = await tab.evaluate(() => {
      step(0);
      const start = document.querySelector('#afterBtn');
      if (!start?.offsetWidth) throw Error('Afterglow missing on title screen');
      if (start.querySelector('.roomCount').textContent !== '15 rooms') throw Error('Expected 15 rooms');
      if (start.querySelector('.best').textContent) throw Error('Legacy score on new chapter');
      start.click();
      const key = (code, down) => dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', {code}));
      function wait(ticks) {
        while (ticks > 0) {
          step(Math.min(10, ticks));
          ticks -= 10;
        }
      }
      function cross(direction, run, settle = 240) {
        key(direction, true);
        wait(run);
        key('Space', true);
        wait(76);
        key('Space', false);
        key(direction, false);
        wait(settle);
      }
      function climb(direction, steps, exitDirection, travel = 135) {
        key(direction, true);
        wait(steps);
        key(direction, false);
        if (direction !== exitDirection) wait(14);
        key(exitDirection, true);
        if (direction !== exitDirection) wait(5);
        key('Space', true);
        wait(travel);
        key('Space', false);
        key(exitDirection, false);
      }
      function run(direction, ticks) {
        key(direction, true);
        wait(ticks);
        key(direction, false);
      }
      const right = 'ArrowRight', left = 'ArrowLeft';
      const rooms = [
        () => { cross(right, 55); climb(left, 45, left); },
        () => { cross(right, 48); climb(left, 40, right); },
        () => { cross(right, 76); run(right, 145); },
        () => { cross(left, 76); run(left, 145); },
        () => { cross(right, 84); climb(left, 38, right); },
        () => { cross(right, 55); climb(left, 40, right, 184); },
        () => { cross(right, 85); climb(left, 40, right, 75); cross(right, 6, 10); },
        () => { cross(right, 48); climb(left, 40, right, 58); wait(180); climb(right, 8, right, 86); },
        () => { cross(right, 46); cross(right, 48); run(right, 80); },
        () => { cross(right, 85); run(right, 32); wait(20); cross(left, 45); run(left, 112); },
        () => { cross(left, 46); cross(left, 48); climb(right, 40, right); },
        () => { cross(right, 48); climb(left, 40, right, 60); cross(right, 12); run(right, 70); },
        () => {
          cross(right, 48); climb(left, 40, right, 58); wait(100);
          run('Space', 82); climb(right, 16, right, 96);
        },
        () => { cross(right, 85); climb(left, 45, left, 56); cross(left, 8, 165); },
        () => {
          cross(right, 46); cross(right, 48); climb(left, 45, left, 56);
          cross(left, 8); climb(left, 9, left, 80);
        }
      ];
      for (const [i, play] of rooms.entries()) {
        wait(15);
        play();
        if (document.querySelector('#pauseBtn').offsetWidth) throw Error('Stuck in room ' + (i + 1));
        wait(120);
      }
      if (!document.querySelector('#winBtn').offsetWidth) throw Error('Victory missing');
      if (localStorage.getItem('mono-rooms.best.v3')) throw Error('Classic score changed');
      if (localStorage.getItem('afterglow.best.v1') !== '12') throw Error('Legacy score overwritten');
      return Number(localStorage.getItem('afterglow.best.v2'));
    });
    if (!result || errors.length) throw Error('Afterglow score or runtime failure ' + errors.join(', '));
    await tab.goto(new URL('/?chapter=afterglow&room=2&debug=1', page.url()).href);
    await tab.evaluate(() => {
      const { game, teleport, die, loadRoom } = window.__MONO;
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

      loadRoom(5); // High Note
      teleport(game.level.exit.x, 460);
      step(3);
      if (game.state !== 'play') throw Error('Door opened without the key');
      const key = game.level.keys[0];
      teleport(key.x, key.y + key.h);
      step(1);
      const gate = game.level.spikes.find(s => s.gate);
      if (!key.collected || gate.active) throw Error('Key did not clear the spike bed');
      die();
      for (let i = 0; i < 10; i++) step(10);
      if (key.collected || !gate.active) throw Error('Respawn left the gate open');

      loadRoom(8); // Gemini
      const press = (code, down) => dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }));
      press('Space', false);
      step(10);
      press('ArrowRight', true);
      for (let i = 0; i < 5; i++) step(9);
      press('Space', true);
      for (let i = 0; i < 8; i++) step(10);
      press('Space', false);
      press('ArrowRight', false);
      for (let i = 0; i < 30; i++) step(10);
      if (glow().stage !== 1 || glow().ball) throw Error('Relay did not wait for a second jump');
      teleport(game.level.exit.x, 460);
      step(3);
      if (game.state !== 'play') throw Error('One star opened a two-star door');
      die();
      for (let i = 0; i < 10; i++) step(10);
      if (glow().stage || glow().lit) throw Error('Respawn kept a relay lit');

      loadRoom(11); // The Loft
      step(10);
      press('Space', true);
      for (let i = 0; i < 10; i++) step(10);
      if (glow().ball) throw Error('Lower jump triggered the upstairs star');
    });
    if (errors.length) throw Error(errors.join(', '));
    return { cleared: 15, seconds: result, errors };
  } finally {
    await ctx.close();
  }
}
