const fs = require('fs');
let app = fs.readFileSync('src/App.jsx', 'utf8');
const lines = app.split('\n');
const bad = [];
lines.forEach((l, i) => {
  if (l.includes('style={') && l.includes(':')) {
    const styleMatch = l.match(/style=(\{[^}]*\})/);
    if (styleMatch) {
      const content = styleMatch[1];
      if (content.includes('"')) {
        bad.push(i + 1);
      }
    }
  }
});
console.log('Bad lines:', bad.length);
bad.forEach(n => console.log(' ', n));
