const fs = require('fs');

let app = fs.readFileSync('src/App.jsx', 'utf8');

// Strategy: replace ALL occurrences of style= followed by a string value
// whether it's style="..." or style={"..."}
// Convert to proper JSX style objects

function fixStyleAttributes(content) {
  // Pattern 1: style="CSS-like string"
  content = content.replace(/style="([^"]*)"/g, (match, cssStr) => {
    const parts = cssStr.split(';').filter(s => s.trim());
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

  // Pattern 2: style={"key":"val"} or style={"key":"val","key2":"val2"}
  content = content.replace(/style=\{("([^"]+)"(?:\s*:\s*"([^"]*)")?(?:,\s*"([^"]+)"\s*:\s*"([^"]*)")*)\}/g, 
    (match) => {
      // Extract all key-value pairs
      const pairs = [];
      const regex = /"([^"]+)"\s*:\s*"([^"]*)"/g;
      let pm;
      while ((pm = regex.exec(match)) !== null) {
        const camelKey = pm[1].replace(/-([a-z])/g, (_, c) => c.toUpperCase());
        pairs.push(camelKey + ':' + JSON.stringify(pm[2]));
      }
      if (pairs.length > 0) {
        return 'style={{' + pairs.join(',') + '}}';
      }
      return match;
    }
  );

  return content;
}

app = fixStyleAttributes(app);
fs.writeFileSync('src/App.jsx', app, 'utf8');

// Verify
const check = fs.readFileSync('src/App.jsx', 'utf8');
const bad1 = check.match(/style="[^"]+"/g);
const bad2 = check.match(/style=\{\"[^\"]+\"\}/g);
console.log('Pattern 1 remaining:', bad1 ? bad1.length : 0);
console.log('Pattern 2 remaining:', bad2 ? bad2.length : 0);
