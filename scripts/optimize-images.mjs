import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imageDir = path.join(__dirname, '..', 'public', 'image');

async function optimize() {
  console.log('🖼️  Otimizando imagens...\n');

  // image02.png → image02.webp (hero background, max 1920px wide)
  await sharp(path.join(imageDir, 'image02.png'))
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(imageDir, 'image02.webp'));
  console.log('✅ image02.png → image02.webp (1920px, q80)');

  // logo1.png → logo1.webp (navbar logo, max 400px wide)
  await sharp(path.join(imageDir, 'logo1.png'))
    .resize({ width: 400, withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile(path.join(imageDir, 'logo1.webp'));
  console.log('✅ logo1.png → logo1.webp (400px, q85)');

  // logo2.png → logo2.webp (footer logo, max 400px wide)
  await sharp(path.join(imageDir, 'logo2.png'))
    .resize({ width: 400, withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile(path.join(imageDir, 'logo2.webp'));
  console.log('✅ logo2.png → logo2.webp (400px, q85)');

  console.log('\n🎉 Todas as imagens otimizadas com sucesso!');
}

optimize().catch(console.error);
