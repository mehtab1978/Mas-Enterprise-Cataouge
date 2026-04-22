import fs from 'fs';
import https from 'https';

const content = fs.readFileSync('./src/App.tsx', 'utf-8');
let currentUrls: string[] = [];
const regex = /imageUrl: '([^']+)'/g;
let match;
while ((match = regex.exec(content)) !== null) {
  currentUrls.push(match[1]);
}
currentUrls = Array.from(new Set(currentUrls));

// Download all images strictly into buffer and get their sizes
async function getSize(url: string) {
  return new Promise((resolve) => {
    https.get(url, { timeout: 5000 }, (res) => {
      let size = 0;
      res.on('data', (c) => size += c.length);
      res.on('end', () => resolve({ url, size }));
    }).on('error', () => resolve({ url, size: 0 })).on('timeout', () => resolve({url, size:0}));
  });
}

(async () => {
  const results = [];
  for(let i=0; i<currentUrls.length; i+=10) {
      const batch = currentUrls.slice(i, i+10);
      const batchRes = await Promise.all(batch.map(url => getSize(url)));
      results.push(...batchRes);
  }
  
  results.sort((a: any, b: any) => a.size - b.size);
  let out = '';
  for(const r of results) {
    out += `${Math.round(r.size/1024)} KB \t ${r.url.split('/').pop()}\n`;
  }
  fs.writeFileSync('all_sizes.txt', out);
  console.log('done writing all_sizes.txt');
})();