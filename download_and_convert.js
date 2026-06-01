const https = require('https');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const targetDir = path.join(__dirname, 'assets', 'images');

const downloads = [
    {
        name: 'case-seo.webp',
        url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80' // SaaS / Analytics Dashboard
    },
    {
        name: 'case-ppc.webp',
        url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80' // E-commerce / Retail Online Transaction
    },
    {
        name: 'case-social.webp',
        url: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=600&q=80' // Fintech / Investment / Mobile charts
    }
];

function downloadFile(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            if (response.statusCode !== 200) {
                reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
                return;
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close(resolve);
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => reject(err));
        });
    });
}

async function run() {
    if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
    }

    console.log("Starting natural portfolio images download and WebP compression...");

    for (const item of downloads) {
        const tempPng = path.join(__dirname, `temp-${item.name}.jpg`);
        const finalWebp = path.join(targetDir, item.name);

        console.log(`Downloading natural image from: ${item.url}`);
        await downloadFile(item.url, tempPng);
        console.log(`Successfully downloaded. Converting to WebP and compressing: ${item.name}...`);

        let quality = 85;
        let sizeKb = 999;

        while (quality > 10) {
            if (fs.existsSync(finalWebp)) {
                fs.unlinkSync(finalWebp);
            }

            await sharp(tempPng)
                .resize(600, 400, { fit: 'cover' }) // ensure consistent size
                .webp({ quality: quality })
                .toFile(finalWebp);

            const stats = fs.statSync(finalWebp);
            sizeKb = stats.size / 1024;
            
            if (sizeKb < 95) {
                console.log(`  Success! ${item.name} size: ${sizeKb.toFixed(2)} KB (Quality: ${quality}%)`);
                break;
            }
            quality -= 5;
        }

        // clean temp file
        try {
            fs.unlinkSync(tempPng);
        } catch (e) {}
    }

    console.log("All natural case study illustrations successfully downloaded and optimized!");
    
    // Auto-clean script
    try {
        fs.unlinkSync(__filename);
        console.log("Script cleaned.");
    } catch (e) {}
}

run().catch(err => {
    console.error("Error during download and compression:", err);
});
