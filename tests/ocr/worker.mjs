// tesseract.js's Node worker, made to load the plain SIMD core instead of the relaxed SIMD one.
// Relaxed SIMD lets each CPU round its integer dot products its own way (AVX-VNNI, for one,
// saturates differently), so the same label read differently depending on which machine a CI
// job landed on. Plain SIMD is fully specified: every CPU gets the same result.
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const tesseract = dirname(createRequire(import.meta.url).resolve('tesseract.js'));
// the CommonJS instance tesseract.js's getCore asks (an `import` would get the ES build instead)
const detect = createRequire(join(tesseract, 'index.js'))('wasm-feature-detect');
detect.relaxedSimd = async () => false;
await import(pathToFileURL(join(tesseract, 'worker-script', 'node', 'index.js')).href);
