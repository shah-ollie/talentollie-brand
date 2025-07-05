const sharp = require('sharp');
const path = require('path');

const inputPath = path.join(__dirname, 'ganerated_images', 'HeroSection.png');
const outputPath = path.join(__dirname, 'public', 'assets', 'images', 'hero-section.webp');

sharp(inputPath)
  .webp({ quality: 90 })
  .toFile(outputPath)
  .then(() => {
    console.log('Image converted successfully!');
    console.log(`Output: ${outputPath}`);
  })
  .catch(err => {
    console.error('Error converting image:', err);
  });