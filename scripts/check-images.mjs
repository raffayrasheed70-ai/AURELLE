// Verifies every photo URL in src/data/images.js loads. Run: npm run check-images
import { IMG, url } from '../src/data/images.js';
let bad = 0;
await Promise.all(Object.entries(IMG).map(async ([key, img]) => {
  try {
    const r = await fetch(url(img.id, 100));
    if (!r.ok || !r.headers.get('content-type')?.startsWith('image/')) throw new Error(`HTTP ${r.status}`);
  } catch (e) { bad++; console.log(`FAILED ${key}: ${e.message}`); }
}));
console.log(bad ? `${bad} image(s) failed.` : `All ${Object.keys(IMG).length} images load.`);
process.exit(bad ? 1 : 0);
