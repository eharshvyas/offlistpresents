import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const svg = readFileSync(resolve(__dirname, '../public/og-banner.svg'));

mkdirSync(resolve(__dirname, '../public'), { recursive: true });

await sharp(svg, { density: 150 })
  .resize(1200, 630)
  .png({ quality: 90 })
  .toFile(resolve(__dirname, '../public/og-banner.png'));

console.log('Generated og-banner.png (1200x630)');
