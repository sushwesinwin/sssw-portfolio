import assert from 'node:assert/strict';
import { TorusKnotGeometry, Matrix4, Euler, Vector3, PerspectiveCamera } from 'three';
import sharp from 'sharp';

// Bake the same sculptural form for mobile and environments without WebGL.
const size = 900;
const geometry = new TorusKnotGeometry(1.05, 0.32, 320, 64, 2, 3);
geometry.applyMatrix4(new Matrix4().makeRotationFromEuler(new Euler(-0.25, 0.6, 0.15)));
const camera = new PerspectiveCamera(43, 1, 0.1, 100);
camera.position.z = 5.8;
camera.updateMatrixWorld();
const vertices = geometry.getAttribute('position');
const normals = geometry.getAttribute('normal');
const indices = geometry.getIndex();
assert.ok(indices && vertices.count > 1000);
const light = new Vector3(-0.5, 0.8, 1).normalize();
const faces = [];
for (let i = 0; i < indices.count; i += 3) {
  const points = [0, 1, 2].map(offset => new Vector3().fromBufferAttribute(vertices, indices.getX(i + offset)));
  const center = points.reduce((sum, p) => sum.add(p), new Vector3()).multiplyScalar(1 / 3);
  const normal = [0, 1, 2].reduce((sum, offset) => sum.add(new Vector3().fromBufferAttribute(normals, indices.getX(i + offset))), new Vector3()).normalize();
  if (normal.dot(camera.position.clone().sub(center)) <= 0) continue;
  const facing = Math.max(0, normal.z);
  const diffuse = Math.max(0, normal.dot(light));
  const highlight = Math.pow(Math.max(0, normal.dot(new Vector3(-0.2, 0.45, 1).normalize())), 16);
  const brightness = Math.min(245, 28 + diffuse * 125 + (1 - facing) * 70 + highlight * 100);
  const color = [brightness * 0.94, brightness * 0.98, brightness].map(Math.round).join(',');
  const projected = points.map(p => {
    p.project(camera);
    return `${((p.x + 1) * size / 2).toFixed(2)},${((1 - p.y) * size / 2).toFixed(2)}`;
  }).join(' ');
  faces.push({ z: center.z, path: `<polygon points="${projected}" fill="rgb(${color})" stroke="rgb(${color})" stroke-width=".65" stroke-linejoin="round"/>` });
}
faces.sort((a, b) => a.z - b.z);
assert.ok(faces.length > 1000);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${faces.map(f => f.path).join('')}</svg>`;
const info = await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(new URL('../public/hero-sculpture.webp', import.meta.url).pathname);
assert.equal(info.width, size);
assert.equal(info.height, size);
assert.ok(info.size < 150_000, 'Fallback must stay lightweight');
geometry.dispose();
console.log(`Baked ${faces.length} faces into a ${Math.round(info.size / 1024)} KB fallback.`);

const sculpture = await sharp(new URL('../public/hero-sculpture.webp', import.meta.url).pathname).png().toBuffer();
const social = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0a0c0f"/><path d="M64 112H1136M64 554H1136" stroke="#ffffff" stroke-opacity=".15"/><g font-family="Arial, Helvetica, sans-serif"><text x="64" y="78" fill="#c99a75" font-size="17" letter-spacing="3">SU SHWE SIN WIN / PORTFOLIO</text><g fill="#f0eee8" font-size="70" letter-spacing="-3"><text x="64" y="225">Thoughtful code.</text><text x="64" y="308" fill="#929aa5">Connected</text><text x="64" y="391">experiences.</text></g><text x="64" y="485" fill="#929aa5" font-size="23">Full-stack software developer · Singapore</text></g><image href="data:image/png;base64,${sculpture.toString('base64')}" x="700" y="110" width="470" height="470"/></svg>`;
const socialInfo = await sharp(Buffer.from(social)).webp({ quality: 90 }).toFile(new URL('../public/portfolio-og.webp', import.meta.url).pathname);
assert.equal(socialInfo.width, 1200);
assert.equal(socialInfo.height, 630);
