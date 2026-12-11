const fs = require('fs');
const content = fs.readFileSync('data/products.ts', 'utf8');
const lines = content.split('\n');

console.log('=== SCANNING FOR BROKEN IMAGE REFERENCES ===');
const photoCalls = [];
lines.forEach((line, i) => {
  const matches = line.match(/photo\(['"]([^'"]+)['"]/g);
  if (matches) {
    matches.forEach(m => {
      const match = m.match(/photo\(['"]([^'"]+)['"]/);
      if (match) photoCalls.push({ line: i+1, file: match[1] });
    });
  });
});

const imageDir = 'public/images/';
const existingFiles = fs.readdirSync(imageDir).filter(f => f.endsWith('.webp') || f.endsWith('.avif') || f.endsWith('.jpg'));

const missing = photoCalls.filter(pc => !existingFiles.includes(pc.file + '.webp') && !existingFiles.includes(pc.file + '.avif') && !existingFiles.includes(pc.file + '.jpg'));

if (missing.length > 0) {
  console.log('MISSING IMAGES:');
  missing.forEach(m => console.log('  Line ' + m.line + ': ' + m.file));
} else {
  console.log('All referenced images exist!');
}

console.log('');
console.log('=== SCANNING FOR 18K DUPLICATION ===');
const dupPatterns = [
  { name: '18K Pure 18K Pure', regex: /18K Pure\s+18K Pure/gi },
  { name: 'Pure Pure', regex: /Pure\s+Pure/gi },
  { name: 'Diamond Diamond', regex: /Diamond\s+Diamond/gi },
  { name: 'Gold Gold', regex: /Gold\s+Gold/gi },
  { name: '18K 18K', regex: /18K\s+18K/gi },
];

lines.forEach((line, i) => {
  dupPatterns.forEach(p => {
    let match;
    while ((match = p.regex.exec(line)) !== null) {
      console.log('  Line ' + (i+1) + ': ' + p.name + ' -> ' + match[0] + ' | ' + line.trim().slice(0, 100));
    }
  });
});
