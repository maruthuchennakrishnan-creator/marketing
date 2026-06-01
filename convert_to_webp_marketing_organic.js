const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const pngPath = 'C:\\Users\\Sureshkumar\\.gemini\\antigravity\\brain\\25600daf-97b2-4cf5-b953-3c3f8377b031\\hero_bg_marketing_organic_3d_1780296110853.png';
const webpDir = path.join(__dirname, 'assets', 'images');
const webpPath = path.join(webpDir, 'hero-bg.webp');

async function compressImage() {
    if (!fs.existsSync(webpDir)) {
        fs.mkdirSync(webpDir, { recursive: true });
    }

    let quality = 75;
    let sizeKb = 999;

    console.log("Compiling and compressing organic digital marketing 3D background image...");

    while (quality > 10) {
        if (fs.existsSync(webpPath)) {
            fs.unlinkSync(webpPath);
        }

        await sharp(pngPath)
            .webp({ quality: quality })
            .toFile(webpPath);

        const stats = fs.statSync(webpPath);
        sizeKb = stats.size / 1024;
        console.log(`Quality setting: ${quality}%, Output Size: ${sizeKb.toFixed(2)} KB`);

        if (sizeKb < 98) {
            console.log(`Success! File is safely under 100KB.`);
            break;
        }

        quality -= 5;
    }

    console.log(`Final optimized WebP created at: ${webpPath} (${sizeKb.toFixed(2)} KB)`);
    
    // Auto-clean script
    try {
        fs.unlinkSync(__filename);
        console.log("Conversion script removed.");
    } catch (e) {}
}

compressImage().catch(err => {
    console.error("Error during image compression:", err);
});
