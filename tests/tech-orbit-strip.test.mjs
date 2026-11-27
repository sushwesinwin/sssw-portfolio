import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';

// Compile TSX for Node without adding a test-runner dependency.
const filename = new URL('../components/TechOrbitStrip.tsx', import.meta.url);
const { outputText } = ts.transpileModule(readFileSync(filename, 'utf8'), {
  compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS },
});
const exports = {};
runInNewContext(outputText, { exports, require: createRequire(filename) });

test('tech icons remain accessible during server rendering without WebGL', () => {
  const html = renderToStaticMarkup(createElement(exports.default, { className: 'existing-strip' },
    createElement('span', { 'aria-label': 'React' }, 'React'),
    createElement('span', { 'aria-label': 'TypeScript' }, 'TypeScript'),
  ));
  assert.match(html, /class="existing-strip"/);
  assert.match(html, /aria-label="React"/);
  assert.match(html, /aria-label="TypeScript"/);
  assert.doesNotMatch(html, /<canvas/);
});
