// Fixed-tick keyboard and touch routes. No debug helpers in the scored run.
async page => {
  async function play(touch) {
    const ctx = await page.context().browser().newContext({
      viewport: touch ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      hasTouch: touch, isMobile: touch
    });
    const tab = await ctx.newPage();
    const errors = [];
    tab.on('pageerror', e => errors.push(e.message));
    try {
      await tab.addInitScript(() => {
        let time = 1;
        window.requestAnimationFrame = callback => window.frame = callback;
        window.step = ticks => {
          do {
            time += Math.min(ticks, 10) * 1000 / 120 + 1e-7;
            window.frame(time);
            ticks -= 10;
          } while (ticks > 0);
        };
      });
      await tab.goto(new URL('/', page.url()).href);
      const score = await tab.evaluate(touch => {
        step(0);
        const $ = s => document.querySelector(s);
        if ($('#encoreBtn .roomCount')?.textContent !== '8 rooms') throw Error('Missing Encore chapter');
        $('#encoreBtn').click();
        step(10);
        const controls = { ArrowLeft: '#btnL', ArrowRight: '#btnR', Space: '#btnJ' };
        function key(code, down) {
          if (touch && controls[code]) {
            $(controls[code]).dispatchEvent(new PointerEvent(down ? 'pointerdown' : 'pointerup', { pointerType: 'touch' }));
          } else {
            dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }));
          }
        }
        function action(code, id) {
          if (touch) $(id).click();
          else { key(code, true); key(code, false); }
          step(10);
        }
        function move(ticks, jump = false) {
          const dir = ticks < 0 ? 'ArrowLeft' : 'ArrowRight';
          key(dir, true);
          if (jump) key('Space', true);
          step(Math.abs(ticks));
          if (jump) key('Space', false);
          key(dir, false);
        }
        function leap(run, fly) { move(run); move(fly, true); }
        function save() { action('KeyR', '#saveEcho'); }
        function delay(ticks) { move(1); step(ticks); }
        function hop() { key('Space', true); step(42); key('Space', false); step(54); }
        function wing(sign) { leap(sign * 38, sign * 85); step(24); }
        function climb() { delay(140); leap(12, 58); leap(8, 62); step(18); }
        function solo(sign) { wing(sign); leap(-sign * 16, -sign * 60); step(20); hop(); }
        function highWire(pause) { delay(36); wing(1); leap(-16, -60); step(pause); }
        const rooms = [
          () => { wing(-1); save(); wing(1); save(); delay(140); leap(12, 58); leap(8, 91); },
          () => {
            leap(55, 13); save();
            leap(12, 56); move(60, true); save();
            delay(140); leap(12, 56); leap(4, 51); move(170, true);
          },
          () => { wing(-1); save(); climb(); save(); climb(); leap(-41, -76); leap(-12, -156); },
          () => { wing(-1); hop(); save(); wing(1); hop(); leap(-37, -69); },
          () => {
            leap(55, 13); save();
            leap(75, 80); leap(30, 92); step(16); save();
            delay(25); leap(12, 56); leap(6, 65); step(18);
            leap(16, 76); step(15); leap(10, 76);
          },
          () => { solo(-1); save(); solo(1); leap(-2, -60); },
          () => {
            wing(-1); save(); delay(36); wing(1); save();
            highWire(20); leap(-28, -61); save();
            highWire(48); leap(-32, -54); move(-137, true);
          },
          () => {
            wing(-1); save(); wing(1); save();
            wing(-1); move(99); step(120); move(38, true); save();
            wing(1); move(-84); step(22); leap(-2, -46); step(160); leap(8, 132);
          }
        ];
        for (const [i, route] of rooms.entries()) {
          route();
          if ($('#pauseBtn').offsetWidth) throw Error('Stuck in Encore ' + (i + 1));
          step(120);
        }
        if (!$('#winBtn').offsetWidth) throw Error('Missing Encore victory');
        if (localStorage.getItem('mono-rooms.best.v3') || localStorage.getItem('afterglow.best.v2')) {
          throw Error('Encore overwrote another score');
        }
        return Number(localStorage.getItem('encore.best.v1'));
      }, touch);
      if (!score || errors.length) throw Error('Failed Encore run ' + errors.join(', '));
      if (!touch) {
        await tab.goto(new URL('/?chapter=encore&room=1&debug=1', page.url()).href);
        await tab.evaluate(score => {
          const { game, die, finishRun } = window.__MONO;
          const encore = () => game.level.encore;
          const press = (code, down = true) => dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }));
          step(0); step(10);
          press('ArrowRight'); step(40); press('ArrowRight', false);
          press('KeyR'); step(120);
          if (encore().tick || encore().tracks.length !== 1) throw Error('Take advanced while waiting');
          press('ArrowLeft'); step(20); press('Escape'); step(90);
          if (encore().tick !== 20) throw Error('Paused echo moved');
          press('Escape'); step(30); die(); step(100);
          if (encore().tick || encore().tracks.length !== 1) throw Error('Lost recording on death');
          press('KeyT'); step(10);
          if (encore().tracks.length !== 1) throw Error('Retry erased recording');
          press('KeyZ'); step(10);
          if (encore().tracks.length || encore().cast.length) throw Error('Undo left an echo behind');
          finishRun();
          if (Number(localStorage.getItem('encore.best.v1')) !== score) throw Error('Practice saved a record');
        }, score);
      }
      return { cleared: 8, score, errors };
    } finally {
      await ctx.close();
    }
  }
  return { keyboard: await play(false), touch: await play(true) };
}
