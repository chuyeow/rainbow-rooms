// Direct player inputs at fixed 120 Hz. Wait between burns to coast and land.
async page => {
  async function fly(touch) {
    const ctx = await page.context().browser().newContext({
      hasTouch: touch, isMobile: touch, viewport: touch ? { width: 390, height: 844 } : { width: 1440, height: 900 }
    });
    try {
      const tab = await ctx.newPage();
      const errors = [];
      tab.on('pageerror', err => errors.push(err.message));
      await tab.addInitScript(() => {
        let time = 1;
        window.requestAnimationFrame = fn => window.frame = fn;
        window.step = ticks => {
          do {
            time += Math.min(10, ticks) * 1000 / 120 + 1e-7;
            window.frame(time);
            ticks -= 10;
          } while (ticks > 0);
        };
      });
      await tab.goto(new URL('/', page.url()).href);
      const seconds = await tab.evaluate(touch => {
        const $ = selector => document.querySelector(selector);
        step(0);
        if ($('#orbitBtn .roomCount')?.textContent !== '8 rooms') throw Error('Orbit missing');
        $('#orbitBtn').click();
        const btn = { ArrowLeft: '#btnL', ArrowRight: '#btnR', Space: '#btnJ' };
        function key(code, down) {
          if (touch) $(btn[code]).dispatchEvent(new PointerEvent(down ? 'pointerdown' : 'pointerup', { pointerType: 'touch' }));
          else dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }));
        }
        function walk(ticks) {
          const dir = ticks < 0 ? 'ArrowLeft' : 'ArrowRight';
          key(dir, true); step(Math.abs(ticks)); key(dir, false);
        }
        function launch(ticks) {
          walk(ticks); step(20);
          key('Space', true); step(1); key('Space', false);
          step(160);
        }
        const routes = [
          () => { launch(127); walk(-354); },
          () => { launch(70); launch(222); walk(-250); },
          () => { launch(343); launch(161); walk(-242); },
          () => { launch(88); launch(-374); launch(-145); launch(358); walk(-154); },
          () => { launch(99); walk(-326); },
          () => { launch(161); launch(226); launch(-255); walk(234); },
          () => { launch(57); launch(-127); launch(372); launch(-194); walk(-138); },
          () => { launch(36); launch(173); launch(165); launch(296); launch(148); walk(-206); }
        ];
        for (const [i, route] of routes.entries()) {
          step(15); route();
          if ($('#pauseBtn').offsetWidth) throw Error('Stuck in Orbit ' + (i + 1));
          step(120);
        }
        if (!$('#winBtn').offsetWidth) throw Error('Victory missing');
        for (const k of ['mono-rooms.best.v3', 'afterglow.best.v2', 'encore.best.v1']) {
          if (localStorage.getItem(k)) throw Error('Other score changed');
        }
        return Number(localStorage.getItem('orbit.best.v1'));
      }, touch);
      if (!seconds || errors.length) throw Error('Orbit failed ' + errors.join(', '));
      if (!touch) {
        await tab.goto(new URL('/?chapter=orbit&room=4&debug=1', page.url()).href);
        await tab.evaluate(score => {
          const { game, setInput, loadRoom, finishRun } = window.__MONO;
          step(0); step(10);
          if (document.querySelector('#hintsBtn').getAttribute('aria-checked') !== 'false') {
            throw Error('Orbit enabled hints');
          }
          setInput({ right: true }); step(134); setInput({ right: false }); step(20);
          if (!game.player.mask || game.level.open) throw Error('Star gate failed');
          setInput({ queue: true }); step(40);
          if (game.player.planet !== -1) throw Error('Failed to launch');
          const paused = JSON.stringify(game.player);
          document.querySelector('#pauseBtn').click(); step(40);
          if (JSON.stringify(game.player) !== paused) throw Error('Physics ran during pause');
          document.querySelector('#pauseBtn').click(); step(160);
          if (game.deaths !== 1 || game.player.planet !== 0 || game.player.mask || game.level.trace.length) {
            throw Error('Well did not reset flight');
          }
          loadRoom(2);
          setInput({ left: true }); step(45); setInput({ left: false });
          if (game.state !== 'dying') throw Error('Crossed a red reef');
          step(100); finishRun();
          if (Number(localStorage.getItem('orbit.best.v1')) !== score) throw Error('Practice saved a record');
        }, seconds);
      }
      return { cleared: 8, seconds, errors };
    } finally {
      await ctx.close();
    }
  }
  return { keyboard: await fly(false), touch: await fly(true) };
}
