import assert from 'node:assert/strict';
import { test } from 'node:test';

import { playsAlone, setupLoop } from '../src/scripts/loop.mjs';

/** Página de mentira com o mínimo que o script usa. */
function fakePage() {
  const listeners = {};
  const calls = [];
  const on = (el) => (name, fn) => (listeners[`${el}:${name}`] = fn);
  const video = {
    classList: { remove: (name) => calls.push(`mostrar ${name}`) },
    addEventListener: on('video'),
    play: async () => calls.push('play'),
    pause: () => calls.push('pause'),
  };
  const button = { hidden: true, dataset: { pause: 'Pausar', play: 'Ver' }, addEventListener: on('button') };
  let seen;
  globalThis.IntersectionObserver = class {
    constructor(fn) { seen = (isIntersecting) => fn([{ isIntersecting }]); }
    observe() {}
  };
  const root = { querySelector: (selector) => (selector === 'video' ? video : button) };
  return { root, video, button, calls, click: () => listeners['button:click'](), scroll: (visible) => seen(visible) };
}

test('só toca sozinho sem pedido de menos movimento nem de economia de dados', () => {
  assert.equal(playsAlone({ reducedMotion: false, saveData: false }), true);
  assert.equal(playsAlone({ reducedMotion: true, saveData: false }), false);
  assert.equal(playsAlone({ reducedMotion: false, saveData: true }), false);
});

test('toca ao aparecer na tela, para ao sair, e o botão pausa de vez', () => {
  const page = fakePage();
  setupLoop(page.root, { reducedMotion: false, saveData: false });
  assert.equal(page.button.hidden, false);
  assert.equal(page.button.textContent, 'Pausar');
  assert.deepEqual(page.calls, []);
  page.scroll(true);
  page.scroll(false);
  assert.deepEqual(page.calls, ['play', 'pause']);
  page.click();
  assert.equal(page.button.textContent, 'Ver');
  page.scroll(true);
  assert.deepEqual(page.calls, ['play', 'pause', 'pause']);
});

test('com menos movimento, nada é baixado até a pessoa pedir', () => {
  const page = fakePage();
  setupLoop(page.root, { reducedMotion: true, saveData: false });
  assert.equal(page.button.textContent, 'Ver');
  page.scroll(true);
  assert.deepEqual(page.calls, []);
  page.click();
  assert.deepEqual(page.calls, ['play']);
});

test('se o navegador recusar, o botão volta a oferecer o vídeo; parar no meio da carga não conta', async () => {
  for (const [name, label] of [['NotAllowedError', 'Ver'], ['AbortError', 'Pausar']]) {
    const page = fakePage();
    page.video.play = () => Promise.reject(Object.assign(new Error(name), { name }));
    setupLoop(page.root, { reducedMotion: false, saveData: false });
    page.scroll(true);
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(page.button.textContent, label);
  }
});
