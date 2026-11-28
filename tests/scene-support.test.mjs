import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import * as React from 'react';
import ts from 'typescript';

function harness({ mobile = true, reduced = false } = {}) {
  const states = [], cleanups = [], queries = [], listeners = new Map();
  let intersect;
  const motion = { matches: !reduced, addEventListener: (_, fn) => listeners.set('motion', fn), removeEventListener() {} };
  const device = { matches: mobile, addEventListener: (_, fn) => listeners.set('device', fn), removeEventListener() {} };
  const document = { hidden: false, addEventListener: (name, fn) => listeners.set(name, fn), removeEventListener: name => listeners.delete(name) };
  const exports = {};
  const { outputText } = ts.transpileModule(readFileSync(new URL('../components/portfolio/SceneSupport.tsx', import.meta.url), 'utf8'), {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS },
  });
  runInNewContext(outputText, {
    exports, document,
    window: { matchMedia: query => { queries.push(query); return query.includes('prefers-reduced-motion') ? motion : device; } },
    IntersectionObserver: class { constructor(callback) { intersect = callback; } observe(node) { assert.ok(node); } disconnect() {} },
    require: name => name === 'react' ? {
      ...React,
      useRef: () => ({ current: {} }),
      useState: initial => { const index = states.length; states.push(initial); return [initial, value => { states[index] = value; }]; },
      useEffect: effect => cleanups.push(effect()),
    } : name === 'react/jsx-runtime' ? {} : assert.fail(`Unexpected import: ${name}`),
  });
  return { hooks: exports, states, queries, motion, device, document, listeners, enter: () => intersect([{ isIntersecting: true }]), leave: () => intersect([{ isIntersecting: false }]), cleanup: () => cleanups.forEach(fn => fn()) };
}

test('mobile scenes load in view and pause offscreen or when the document is hidden', () => {
  const h = harness();
  h.hooks.useSceneVisibility();
  assert.deepEqual(h.queries, ['(prefers-reduced-motion: no-preference)']);
  assert.deepEqual(h.states, [true, false, false]);
  h.enter();
  assert.deepEqual(h.states, [true, true, true]);
  h.leave();
  assert.deepEqual(h.states, [true, false, true]);
  h.enter();
  h.document.hidden = true;
  h.listeners.get('visibilitychange')();
  assert.equal(h.states[1], false);
  h.cleanup();
});

test('reduced motion retains the fallback on mobile', () => {
  const h = harness({ reduced: true });
  h.hooks.useSceneVisibility();
  h.enter();
  assert.equal(h.states[0], false);
  assert.equal(h.states[2], false);
  h.cleanup();
});

test('scene resolution stays light on mobile and updates when device conditions change', () => {
  const h = harness();
  h.hooks.useSceneDpr();
  assert.equal(h.states[0], 1);
  h.device.matches = false;
  h.listeners.get('device')();
  assert.equal(h.states[0], 1.5);
  h.cleanup();
});
