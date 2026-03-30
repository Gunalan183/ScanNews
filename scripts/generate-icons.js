// Run this script to generate PWA icons
// You'll need to create a base icon (icon.png) first

const sharp = require('sharp');
const fs = require('fs');

const sizes = [192, 512];

async function generateIcons() {
  if (!fs.existsSync('public/icon.png')) {
    console.log('Please create public/icon.png first (512x512 recommended)');
    return;
  }

  for (const size of sizes) {
    await sharp('public/icon.png')
      .resize(size, size)
      .toFile(`public/icon-${size}x${size}.png`);
    console.log(`Generated icon-${size}x${size}.png`);
  }

  await sharp('public/icon.png')
    .resize(32, 32)
    .toFile('public/favicon.ico');
  console.log('Generated favicon.ico');
}

generateIcons().catch(console.error);
