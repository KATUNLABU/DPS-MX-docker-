const fs = require('fs');
const path = require('path');

const replacements = {
    'Láser': 'Laser',
    'láser': 'laser'
};

function fixMojibake(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    for (const [mojibake, correct] of Object.entries(replacements)) {
        const regex = new RegExp(mojibake, 'g');
        content = content.replace(regex, correct);
    }
    
    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Fixed:', filePath);
    }
}

function walkDirs(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walkDirs(fullPath);
        } else if (/\.(astro|ts|tsx|js|jsx|json|md)$/.test(file)) {
            fixMojibake(fullPath);
        }
    }
}

walkDirs(path.join(__dirname, 'src'));
console.log('Done');
