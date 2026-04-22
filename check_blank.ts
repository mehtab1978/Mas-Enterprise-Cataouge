import fs from 'fs';
import { Jimp } from 'jimp';

const content = fs.readFileSync('./src/App.tsx', 'utf-8');
let currentUrls: string[] = [];
const regex = /imageUrl: '([^']+)'/g;
let match;
while ((match = regex.exec(content)) !== null) {
  currentUrls.push(match[1]);
}
currentUrls = Array.from(new Set(currentUrls));

async function checkImage(url: string) {
  try {
    const image = await Jimp.read(url);
    const w = image.bitmap.width;
    const h = image.bitmap.height;
    let whitePixels = 0;
    
    // sample pixels
    for(let x=0; x<w; x+=2) {
      for(let y=0; y<h; y+=2) {
        const hex = image.getPixelColor(x, y);
        const rgba = Jimp.intToRGBA(hex);
        // check if nearly white
        if (rgba.r > 240 && rgba.g > 240 && rgba.b > 240) {
          whitePixels++;
        }
      }
    }
    const totalSampled = (Math.ceil(w/2) * Math.ceil(h/2));
    const whiteRatio = whitePixels / totalSampled;
    return { url, whiteRatio, w, h };
  } catch(e) {
    return { url, whiteRatio: 1, w: 0, h: 0 }; // Assume blank if failed
  }
}

async function run() {
  const results = [];
  for(let i=0; i<currentUrls.length; i+=10) {
    const batch = currentUrls.slice(i, i+10);
    const res = await Promise.all(batch.map(url => checkImage(url)));
    results.push(...res);
    console.log(`Checked ${Math.min(i+10, currentUrls.length)} / ${currentUrls.length}`);
  }
  
  results.sort((a,b) => b.whiteRatio - a.whiteRatio);
  let out = '';
  for(const r of results) {
    out += `${(r.whiteRatio*100).toFixed(2)}% white \t ${r.w}x${r.h} \t ${r.url.split('/').pop()}\n`;
  }
  fs.writeFileSync('image_stats.txt', out);
}
run();