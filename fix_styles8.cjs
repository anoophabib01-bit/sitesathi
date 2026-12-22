const fs = require('fs');
let app = fs.readFileSync('src/App.jsx', 'utf8');

// Find ALL occurrences of style={"..."} and replace with proper objects
const regex = /style=\{"([^"]+)"\}/g;
let match;
let count = 0;

while ((match = regex.exec(app)) !== null) {
  const fullMatch = match[0];
  const content = match[1];
  
  // Parse the JSON-like string
  const pairs = [];
  // Match "key":"value" patterns
  const pairRegex = /"([^"]+)"\s*:\s*"([^"]*)"/g;
  let pairMatch;
  
  while ((pairMatch = pairRegex.exec(content)) !== null) {
    const key = pairMatch[1];
    const val = pairMatch[2];
    const camelKey = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    pairs.push(camelKey + ':' + JSON.stringify(val));
  }
  
  if (pairs.length > 0) {
    const replacement = 'style={{' + pairs.join(',') + '}}';
    app = app.replace(fullMatch, replacement);
    count++;
  }
}

fs.writeFileSync('src/App.jsx', app, 'utf8');
console.log('Fixed', count, 'style attributes');

const check = fs.readFileSync('src/App.jsx', 'utf8');
const bad = check.match(/style=\{\"[^\"]+\"\}/g);
console.log('Remaining:', bad ? bad.length : 0);
