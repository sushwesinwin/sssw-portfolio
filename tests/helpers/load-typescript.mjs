import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const root = new URL('../../', import.meta.url);
const cache = new Map();

// Use the installed TypeScript compiler to test SSR without another dependency.
export function loadTypescript(relativePath) {
  const filename = new URL(relativePath, root);
  if (cache.has(filename.href)) return cache.get(filename.href);
  const nativeRequire = createRequire(filename);
  const exports = {};
  cache.set(filename.href, exports);
  const { outputText } = ts.transpileModule(readFileSync(filename, 'utf8'), {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  });
  const require = name => {
    if (name.endsWith('.css')) return {};
    if (name.startsWith('.') || name.startsWith('@/')) {
      const base = name.startsWith('@/') ? new URL(name.slice(2), root) : new URL(name, filename);
      const local = ['.ts', '.tsx', '.jsx'].map(extension => new URL(base.href + extension)).find(candidate => existsSync(candidate));
      if (local) return loadTypescript(local.href);
    }
    return nativeRequire(name);
  };
  runInNewContext(outputText, { exports, require, URL });
  return exports;
}
