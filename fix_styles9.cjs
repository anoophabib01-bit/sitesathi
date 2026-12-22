const fs = require('fs');
let app = fs.readFileSync('src/App.jsx', 'utf8');

// Match style={"key":"val","key2":"val2"} patterns
// Use a non-global approach with split
const pattern = /style=\{"([^}]+)"\}/g;

// Replace one at a time without global flag issues
let result = app;
let m;
const matches = [];
while ((m = pattern.exec(app)) !== null) {
  matches.push(m);
}

let count = 0;
for (const match of matches) {
  const fullMatch = match[0];
  const content = match[1];
  
  const pairs = [];
  const pairRegex = /"([^"]+)"\s*:\s*"([^"]*)"/g;
  let pm;
  // Reset regex state
  pairRegex.lastIndex = 0;
  while ((pm = pairRegex.exec(content)) !== null) {
    const camelKey = pm[1].replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    pairs.push(camelKey + ':' + JSON.stringify(pm[2]));
  }
  
  if (pairs.length > 0) {
    const replacement = 'style={{' + pairs.join(',') + '}}';
    result = result.replace(fullMatch, replacement);
    count++;
  }
}

fs.writeFileSync('src/App.jsx', result, 'utf8');
console.log('Fixed', count, 'style attributes');

const check = fs.readFileSync('src/App.jsx', 'utf8');
const bad = check.match(/style=\{\"[^\"]+\"\}/g);
console.log('Remaining:', bad ? bad.length : 0);
if (bad && bad.length > 0) {
  bad.slice(0, 3).forEach(b => console.log(' ', b.substring(0, 80)));
}
