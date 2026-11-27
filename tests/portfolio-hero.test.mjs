import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { loadTypescript } from './helpers/load-typescript.mjs';

const Hero = loadTypescript('components/portfolio/Hero.tsx').default;

test('hero renders identity, location and restored tech icons without removed CTAs', () => {
  const html = renderToStaticMarkup(createElement(Hero));
  assert.match(html, /Su Shwe Sin Win/);
  const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '';
  assert.match(heading.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' '), /Su Shwe Sin Win/);
  assert.match(html, /Full-stack software developer/);
  assert.match(html, /href="#work"/);
  assert.match(html, /Open to connection/);
  assert.doesNotMatch(html, /Scroll to discover/);
  assert.match(html, /hero-logo-strip/);
  assert.equal((html.match(/hero-logo-slot /g) ?? []).length, 5);
  assert.doesNotMatch(html, /Explore my work|Download résumé|download=""/);
  assert.match(html, /aria-labelledby="hero-title"/);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.ok(existsSync(new URL('../public/Su_Shwe_Sin_Win_Web_Developer_Resume.pdf', import.meta.url)));
});

test('hero displays the existing lanyard card instead of the sculpture', () => {
  const html = renderToStaticMarkup(createElement(Hero));
  assert.match(html, /developer ID badge/);
  assert.match(html, /Flip card/);
  assert.match(html, /sssw.png/);
  assert.doesNotMatch(html, /<canvas/);
  assert.doesNotMatch(html, /hero-sculpture.webp/);
});
