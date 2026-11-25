import assert from 'node:assert/strict';
import { test } from 'node:test';
import { stepRope } from '../lib/lanyard-physics.ts';

const makeRope = () => Array.from({ length: 13 }, (_, i) => ({ x: 200, y: i * 10, px: 200, py: i * 10 }));

test('rope stays anchored, follows a drag target, and settles after a flick', () => {
  const points = makeRope();
  for (let i = 0; i < 120; i++) stepRope(points, 400, 120, i * 1000 / 60, true, { x: 270, y: 80 });
  assert.equal(points[0].x, 200);
  assert.equal(points[0].y, 0);
  assert.equal(points[12].x, 270);
  assert.equal(points[12].y, 80);
  points[12].px -= 20;
  for (let i = 0; i < 600; i++) stepRope(points, 400, 120, i * 1000 / 60, true, null);
  assert.ok(points.every(p => Number.isFinite(p.x) && Number.isFinite(p.y)));
  assert.ok(Math.abs(points[12].x - 200) < 1);
  assert.ok(Math.abs(points[12].y - 120) < 2);
});

test('ambient breeze is subtle and long-running physics remains bounded', () => {
  const points = makeRope();
  let maxSway = 0;
  for (let i = 0; i < 3600; i++) {
    stepRope(points, 400, 120, i * 1000 / 60, false, null);
    maxSway = Math.max(maxSway, Math.abs(points[12].x - 200));
  }
  assert.ok(maxSway > 0.1 && maxSway < 20);
  assert.ok(Math.hypot(points[12].x - 200, points[12].y) < 122);
});

test('an offset, compressed rope drops and settles without unstable coordinates', () => {
  const points = makeRope().map((p, i) => ({ ...p, x: p.x + Math.sin(i / 12 * Math.PI / 2) * 48, px: p.x + Math.sin(i / 12 * Math.PI / 2) * 48, y: p.y * 0.45, py: p.py * 0.45 }));
  for (let i = 0; i < 300; i++) stepRope(points, 400, 120, i * 1000 / 60, true, null);
  assert.ok(points.every(p => Number.isFinite(p.x) && Number.isFinite(p.y)));
  assert.ok(Math.abs(points[12].x - 200) < 1);
  assert.ok(Math.abs(points[12].y - 120) < 2);
});
