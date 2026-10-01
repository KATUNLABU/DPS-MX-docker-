const fs = require('fs');
let text = fs.readFileSync('src/data/machines.ts', 'utf8');

const lines = text.split('\n');
const newLines = [];
let currentId = null;

for(let i=0; i<lines.length; i++) {
  let line = lines[i];
  const idMatch = line.match(/id: \"([^\"]+)\"/);
  if(idMatch) {
    currentId = idMatch[1];
  }
  
  if (line.includes('videoUrl:') || line.includes('videoTeaserUrl:')) {
     continue; // remove old ones to avoid duplicates
  }

  // Insert before 'features:'
  if(currentId && line.includes('features:')) {
    newLines.push(`    videoUrl: "/videos/${currentId}.mp4",`);
    newLines.push(`    videoTeaserUrl: "/videos/teaser-${currentId}.mp4",`);
  }
  
  newLines.push(line);
}

fs.writeFileSync('src/data/machines.ts', newLines.join('\n'));
console.log('updated machines.ts again');
