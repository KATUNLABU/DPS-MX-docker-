const fs = require('fs');
const path = require('path');

function fixEncoding(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    try {
        if (content.includes('Ã')) {
            const fixed = Buffer.from(content, 'latin1').toString('utf8');
            fs.writeFileSync(filePath, fixed, 'utf8');
            console.log('Fixed:', filePath);
        }
    } catch (e) {
        console.error('Could not fix', filePath, e);
    }
}

function walkDirs(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walkDirs(fullPath);
        } else if (/\.(astro|ts|tsx|js|jsx|json|md)$/.test(file)) {
            fixEncoding(fullPath);
        }
    }
}

walkDirs(path.join(__dirname, 'src'));
console.log('Done');
