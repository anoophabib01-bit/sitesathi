const fs = require('fs');

let app = fs.readFileSync('src/App.jsx', 'utf8');

// Fix style={\"...\"} patterns -> style={{...}}
app = app.replace(/style=\{\"([^\"]+)\"\}/g, (match, content) => {
  const parts = content.split(';').filter(s => s.trim());
  const obj = {};
  parts.forEach(part => {
    const colonIdx = part.indexOf(':');
    if (colonIdx > -1) {
      const prop = part.substring(0, colonIdx).trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      const val = part.substring(colonIdx + 1).trim();
      obj[prop] = val;
    }
  });
  return 'style=' + JSON.stringify(obj);
});

fs.writeFileSync('src/App.jsx', app, 'utf8');

const check = fs.readFileSync('src/App.jsx', 'utf8');
const bad = check.match(/style=\{\"[^\"]+\"\}/g);
console.log('Remaining bad styles:', bad ? bad.length : 0);
