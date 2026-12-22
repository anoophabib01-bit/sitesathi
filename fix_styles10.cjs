const fs = require('fs');
let app = fs.readFileSync('src/App.jsx', 'utf8');

// Fix: replace all style={"key":"val"} patterns
// Use string replacement with the exact match pattern
const lines = app.split('\n');
let fixed = 0;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('style={')){
    // Find all style={\"key\":\"val\"} or multi-key patterns
    const newLine = line.replace(/style=\{"([^"]+)"\}/g, (match, content) => {
      // content is like: color":"var(--color-ink)  or  color":"var(--color-ink)","background":"var(--color-cream)
      const parts = content.split('","');
      const pairs = [];
      parts.forEach(part => {
        const idx = part.indexOf('":"');
        if (idx > -1) {
          const key = part.substring(0, idx).replace(/^"/, '').trim();
          const val = part.substring(idx + 2).replace(/"$/, '').trim();
          const camelKey = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
          pairs.push(camelKey + ':' + JSON.stringify(val));
        }
      });
      return 'style={{' + pairs.join(',') + '}}';
    });
    if (newLine !== line) {
      lines[i] = newLine;
      fixed++;
    }
  }
}

app = lines.join('\n');
fs.writeFileSync('src/App.jsx', app, 'utf8');
console.log('Fixed', fixed, 'lines');

const check = fs.readFileSync('src/App.jsx', 'utf8');
const bad = check.match(/style=\{\"[^\"]+\"\}/g);
console.log('Remaining bad:', bad ? bad.length : 0);
