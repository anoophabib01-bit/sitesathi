const fs = require('fs');
let app = fs.readFileSync('src/App.jsx', 'utf8');
const lines = app.split('\n');
let fixed = 0;

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('style={')){
    const line = lines[i];
    // Find the style={...} portion
    const styleMatch = line.match(/style=(\{[^}]*\})/);
    if (styleMatch) {
      const content = styleMatch[1];
      // Check if it's bad (contains quotes inside)
      if (content.includes('"') && !content.startsWith('{...')) {
        // Extract key-value pairs from the bad format
        // Pattern: {"key":"value"} or {"key":"val","key2":"val2"}
        const clean = content.replace(/^{/, '').replace(/}$/, '');
        const pairs = [];
        // Split by ","  pattern (quoted key followed by : and quoted value)
        const parts = clean.match(/"[^"]+"\s*:\s*"[^"]*"/g);
        if (parts) {
          const obj = {};
          parts.forEach(pair => {
            const [k, v] = pair.split(':').map(s => s.trim().replace(/"/g, ''));
            const camelK = k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
            obj[camelK] = v;
          });
          const newStyle = 'style=' + JSON.stringify(obj);
          lines[i] = line.replace(/style=\{[^}]*\}/, newStyle);
          fixed++;
        }
      }
    }
  }
}

app = lines.join('\n');
fs.writeFileSync('src/App.jsx', app, 'utf8');
console.log('Fixed', fixed, 'lines');

const check = fs.readFileSync('src/App.jsx', 'utf8');
const bad = check.match(/style=\{[^}]*"[^}]*\}/g);
console.log('Remaining bad styles:', bad ? bad.length : 0);
