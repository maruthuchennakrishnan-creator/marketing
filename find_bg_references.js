const fs = require('fs');
const path = require('path');

const files = [
    'about.html', 'blog.html', 'contact.html', 'dashboard-admin.html',
    'dashboard-agency.html', 'dashboard-client.html', 'index.html',
    'login.html', 'portfolio.html', 'services.html', 'signup.html',
    'assets/css/style.css'
];

files.forEach(file => {
    const fullPath = path.join(__dirname, file);
    if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        if (content.includes('bg.avif') || content.includes('bg2.avif') || content.includes('hero-bg.webp')) {
            console.log(`Found reference in: ${file}`);
            // Let's find exactly which lines they are
            const lines = content.split('\n');
            lines.forEach((line, idx) => {
                if (line.includes('bg.avif') || line.includes('bg2.avif') || line.includes('hero-bg.webp')) {
                    console.log(`  Line ${idx + 1}: ${line.trim()}`);
                }
            });
        }
    }
});
