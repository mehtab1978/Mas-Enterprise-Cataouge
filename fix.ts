import fs from 'fs';
import https from 'https';
import sizeOf from 'image-size';

const newImagesString = `
[url=https://ibb.co/GvqsLbsy][img]https://i.ibb.co/0jxBSdBT/PDF1-P43-IMG1.png[/img][/url]
[url=https://ibb.co/twTV7LS9][img]https://i.ibb.co/0pRHgskx/PDF1-P44-IMG1.png[/img][/url]
[url=https://ibb.co/N2fCDR23][img]https://i.ibb.co/ZzvX49zJ/PDF1-P45-IMG1.png[/img][/url]
[url=https://ibb.co/V4xBWKf][img]https://i.ibb.co/rr3yGWD/PDF1-P46-IMG1.png[/img][/url]
[url=https://ibb.co/7d4vd9Tz][img]https://i.ibb.co/4ndWnQDf/PDF1-P34-IMG1.png[/img][/url]
[url=https://ibb.co/KcWrKHHZ][img]https://i.ibb.co/NgKyTzzh/PDF1-P35-IMG1.png[/img][/url]
[url=https://ibb.co/jk3GwS8n][img]https://i.ibb.co/SwV0mz6F/PDF1-P36-IMG1.png[/img][/url]
[url=https://ibb.co/67sy2PMB][img]https://i.ibb.co/5gc1d80F/PDF1-P37-IMG1.png[/img][/url]
[url=https://ibb.co/Z6dWxgyT][img]https://i.ibb.co/JRn5HpXk/PDF1-P38-IMG1.png[/img][/url]
[url=https://ibb.co/C39BPsyC][img]https://i.ibb.co/yck04BCv/PDF1-P39-IMG1.png[/img][/url]
[url=https://ibb.co/cSsQqTF1][img]https://i.ibb.co/q32p61sd/PDF1-P40-IMG1.png[/img][/url]
[url=https://ibb.co/twZNJqPG][img]https://i.ibb.co/qL04rNFS/PDF1-P41-IMG1.png[/img][/url]
[url=https://ibb.co/d4GTmLFv][img]https://i.ibb.co/r24jdcYh/PDF1-P42-IMG1.png[/img][/url]
[url=https://ibb.co/PshC03V4][img]https://i.ibb.co/j9M4sBjG/PDF1-P24-IMG1.png[/img][/url]
[url=https://ibb.co/PzJ17dWM][img]https://i.ibb.co/QjhY24Hk/PDF1-P25-IMG1.png[/img][/url]
[url=https://ibb.co/chkcG1d5][img]https://i.ibb.co/WvGWb619/PDF1-P26-IMG1.png[/img][/url]
[url=https://ibb.co/CKQ6Hj32][img]https://i.ibb.co/xq6Y7ntH/PDF1-P27-IMG1.png[/img][/url]
[url=https://ibb.co/842Xhs2v][img]https://i.ibb.co/3YWkJdW6/PDF1-P28-IMG1.png[/img][/url]
[url=https://ibb.co/zWvfhTdY][img]https://i.ibb.co/JWJkRwZ4/PDF1-P29-IMG1.png[/img][/url]
[url=https://ibb.co/35Yqx4NH][img]https://i.ibb.co/8n4pyN5V/PDF1-P30-IMG1.png[/img][/url]
[url=https://ibb.co/BHZP5wkN][img]https://i.ibb.co/9mTvkGPt/PDF1-P31-IMG1.png[/img][/url]
[url=https://ibb.co/GfLjc1jW][img]https://i.ibb.co/7x5F2TFn/PDF1-P32-IMG1.png[/img][/url]
[url=https://ibb.co/DD05s2r6][img]https://i.ibb.co/C5RhNGPX/PDF1-P33-IMG1.png[/img][/url]
[url=https://ibb.co/FLF1dxM1][img]https://i.ibb.co/dwRvHWqv/PDF1-P16-IMG1.png[/img][/url]
[url=https://ibb.co/fdQcyNjQ][img]https://i.ibb.co/9HGM14QG/PDF1-P17-IMG1.png[/img][/url]
[url=https://ibb.co/KpzWPvXQ][img]https://i.ibb.co/JwFH1JKb/PDF1-P18-IMG1.png[/img][/url]
[url=https://ibb.co/Kzjmr6qD][img]https://i.ibb.co/6JRNWYP8/PDF1-P19-IMG1.png[/img][/url]
[url=https://ibb.co/VcBXVsZw][img]https://i.ibb.co/S4vqNz8f/PDF1-P20-IMG1.png[/img][/url]
[url=https://ibb.co/Q728zTYK][img]https://i.ibb.co/35DfGjSC/PDF1-P21-IMG1.png[/img][/url]
[url=https://ibb.co/zH6sXnvt][img]https://i.ibb.co/G3H7WxSr/PDF1-P22-IMG1.png[/img][/url]
[url=https://ibb.co/7DYp19F][img]https://i.ibb.co/3brFCJH/PDF1-P23-IMG1.png[/img][/url]
[url=https://ibb.co/0VckvV7F][img]https://i.ibb.co/Wp6QjphP/PDF1-P5-IMG1.png[/img][/url]
[url=https://ibb.co/gMRWqqSM][img]https://i.ibb.co/5WRjpprW/PDF1-P6-IMG1.png[/img][/url]
[url=https://ibb.co/pv2zvyxY][img]https://i.ibb.co/qMBsM5dT/PDF1-P7-IMG1.png[/img][/url]
[url=https://ibb.co/5h2wzHbM][img]https://i.ibb.co/3mkQ8Zgr/PDF1-P8-IMG1.png[/img][/url]
[url=https://ibb.co/cXMBhcX2][img]https://i.ibb.co/LhbFdzh9/PDF1-P9-IMG1.png[/img][/url]
[url=https://ibb.co/4gmcJk6Y][img]https://i.ibb.co/HpF0XZWx/PDF1-P12-IMG1.png[/img][/url]
[url=https://ibb.co/Kx0KyR4f][img]https://i.ibb.co/v4wXzgyT/PDF1-P14-IMG1.png[/img][/url]
[url=https://ibb.co/VpjX8bgD][img]https://i.ibb.co/2YnXBRvP/PDF1-P15-IMG1.png[/img][/url]
[url=https://ibb.co/RktN0jFK][img]https://i.ibb.co/NdfrjTvq/PDF1-P1-IMG1.png[/img][/url]
[url=https://ibb.co/21KrRD3N][img]https://i.ibb.co/RkHKtxTy/PDF1-P2-IMG1.png[/img][/url]
[url=https://ibb.co/3yD8SWjx][img]https://i.ibb.co/KjMQV7ft/PDF1-P3-IMG1.png[/img][/url]
[url=https://ibb.co/t7192g3][img]https://i.ibb.co/ddHRpF7/PDF1-P4-IMG1.png[/img][/url]
`;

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
          resolve({ width: 1, height: 1 });
        }
      });
    }).on('error', () => resolve({ width: 1, height: 1 }));
  });
}

async function run() {
  const content = fs.readFileSync('./src/App.tsx', 'utf-8');
  let currentUrls = [];
  const regex = /imageUrl: '([^']+)'/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    currentUrls.push(match[1]);
  }

  const newImgRegex = /\[img\](.*?)\[\/img\]/g;
  while ((match = newImgRegex.exec(newImagesString)) !== null) {
    currentUrls.push(match[1]);
  }
  
  // Duduplicate URLs
  currentUrls = Array.from(new Set(currentUrls));
  
  console.log('Fetching dimensions for', currentUrls.length, 'images...');
  const doorsData = [];
  
  for (const url of currentUrls) {
    const dims: any = await getDims(url);
    const aspect = dims.width / dims.height;
    doorsData.push({ url, aspect });
  }
  
  // Sort by aspect ratio descending (squares/horizontal first, tall doors last)
  doorsData.sort((a, b) => b.aspect - a.aspect);
  
  const lines = content.split('\n');
  const newLines = [];
  let inArray = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('const DOORS: {')) {
      inArray = true;
      newLines.push(line);
      
      doorsData.forEach((d, idx) => {
        const id = idx + 1;
        const fn = d.url.split('/').pop().split('.')[0];
        // If it's very tall, don't use it or something, but the instruction is just to sort
        newLines.push(`  { id: ${id}, imageUrl: '${d.url}', alt: '${fn}' },`);
      });
      continue;
    }
    if (inArray && line.includes('];')) {
      inArray = false;
      newLines.push(line);
      continue;
    }
    if (inArray) {
       // skip
       continue;
    }
    newLines.push(line);
  }

  fs.writeFileSync('./src/App.tsx', newLines.join('\n'), 'utf-8');
  console.log('Done mapping and sorting!');
}
run();
