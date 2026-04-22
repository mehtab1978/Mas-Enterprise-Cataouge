import https from 'https';
import fs from 'fs';
import sizeOf from 'image-size';

const content = fs.readFileSync('./src/App.tsx', 'utf-8');
const urls: string[] = [];
const regex = /imageUrl: '([^']+)'/g;
let match;
while ((match = regex.exec(content)) !== null) {
  urls.push(match[1]);
}

const uniqueUrls = Array.from(new Set(urls));
console.log('Checking', uniqueUrls.length, 'unique URLs');

async function getDims(url: string) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      const chunks: Buffer[] = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        try {
          const dims = sizeOf(Buffer.concat(chunks));
          resolve(dims);
        } catch(e) {
          resolve(null);
        }
      });
    }).on('error', () => resolve(null));
  });
}

(async () => {
  for (let i = 0; i < uniqueUrls.length; i++) {
    const url = uniqueUrls[i];
    const dims: any = await getDims(url);
    if (dims) {
      console.log(`${url.split('/').pop()}: ${dims.width}x${dims.height}`);
    } else {
      console.log(`${url.split('/').pop()}: ERROR`);
    }
  }
})();
