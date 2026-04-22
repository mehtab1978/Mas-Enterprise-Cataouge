import https from 'https';
import fs from 'fs';

const content = fs.readFileSync('./src/App.tsx', 'utf-8');
let currentUrls: string[] = [];
const regex = /imageUrl: '([^']+)'/g;
let match;
while ((match = regex.exec(content)) !== null) {
  currentUrls.push(match[1]);
}
currentUrls = Array.from(new Set(currentUrls));

async function getSize(url: string) {
  return new Promise((resolve) => {
    https.request(url, { method: 'HEAD', timeout: 5000 }, (res) => {
      resolve({ url, size: parseInt(res.headers['content-length'] || 0, 10) });
    }).on('error', () => resolve({ url, size: 0 })).on('timeout', () => resolve({url, size:0})).end();
  });
}

(async () => {
  const results = [];
  // fetch in batches of 10
  for(let i=0; i<currentUrls.length; i+=10) {
      const batch = currentUrls.slice(i, i+10);
      const batchRes = await Promise.all(batch.map(url => getSize(url)));
      results.push(...batchRes);
  }
  
  results.sort((a: any, b: any) => a.size - b.size);
  let out = '';
  // print ones under 50KB
  for(const r of results) {
    if (r.size < 50000) {
      out += `${Math.round(r.size/1024)} KB \t ${r.url.split('/').pop()}\n`;
    }
  }
  fs.writeFileSync('sizes.txt', out);
  console.log('done');
})();