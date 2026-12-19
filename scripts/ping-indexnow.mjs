import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'gerontology.app';
const KEY = '4e8c2f9a7b1d6053c8e4a2f1907b3d6c';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const manifestPath = path.resolve(scriptDir, '../docs/CONTENT_MANIFEST.json');

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const urlList = [
  ...new Set(
    manifest.pages
      .filter((page) => page.status === 'published' && typeof page.url === 'string')
      .map((page) => new URL(page.url, `https://${HOST}`).toString()),
  ),
];

if (urlList.length === 0) {
  throw new Error('No published URLs found in docs/CONTENT_MANIFEST.json');
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`Submitting ${urlList.length} published URLs to IndexNow (${ENDPOINT})...`);

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify(payload),
});

const body = await response.text();
console.log(`IndexNow response: HTTP ${response.status} ${response.statusText}`);
if (body) {
  console.log(body);
}

if (!response.ok && response.status !== 202) {
  process.exit(1);
}
