export type RopePoint = { x: number; y: number; px: number; py: number };

// Fixed 60 Hz Verlet integration; damping is a decay rate, not a frame-rate multiplier.
export function stepRope(
  points: RopePoint[],
  width: number,
  length: number,
  time: number,
  reducedMotion: boolean,
  target: { x: number; y: number } | null,
) {
  const segments = points.length - 1;
  for (let i = 1; i <= segments; i++) {
    const p = points[i];
    const vx = (p.x - p.px) * Math.exp(-0.6 * 10 / 60);
    const vy = (p.y - p.py) * Math.exp(-0.6 * 10 / 60);
    p.px = p.x;
    p.py = p.y;
    p.x += vx + (reducedMotion ? 0 : Math.sin(time / 1300) * 0.025);
    p.y += vy + 0.55;
  }
  for (let iteration = 0; iteration < 24; iteration++) {
    points[0].x = width / 2;
    points[0].y = 0;
    if (target) {
      points[segments].x = target.x;
      points[segments].y = target.y;
    }
    for (let i = 0; i < segments; i++) {
      const a = points[i], b = points[i + 1];
      const dx = b.x - a.x, dy = b.y - a.y;
      const distance = Math.hypot(dx, dy) || 0.001;
      const correction = (distance - length / segments) / distance;
      const aWeight = i === 0 ? 0 : 1;
      const bWeight = target && i === segments - 1 ? 0 : 1;
      const total = aWeight + bWeight;
      a.x += dx * correction * aWeight / total;
      a.y += dy * correction * aWeight / total;
      b.x -= dx * correction * bWeight / total;
      b.y -= dy * correction * bWeight / total;
    }
  }
}
