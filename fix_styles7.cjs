const fs = require('fs');
let app = fs.readFileSync('src/App.jsx', 'utf8');

// Replace all style={"key":"value"} or style={"key":"value","key2":"value2"} patterns
// These are still strings, need to be objects
app = app.replace(/style=\{"([^"]+)"\}/g, (match, content) => {
  // content like: color":"var(--color-ink)  OR  background":"var(--color-cream)
  // It's a single key:value pair in JSON format
  const parts = content.split('":"');
  if (parts.length >= 2) {
    const key = parts[0].replace(/^"/, '').trim();
    let val = parts.slice(1).join('":"'); // rejoin in case value has colons
    val = val.replace(/"$/, '').trim();
    const camelKey = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    return 'style={{' + camelKey + ':' + JSON.stringify(val) + '}}';
  }
  return match;
});

// Also catch any style={"key1":"val1","key2":"val2"} multi-property
app = app.replace(/style=\{"([^}]+)"\}/g, (match, content) => {
  if (content.includes('":"')) {
    const pairs = [];
    const regex = /"([^"]+)"\s*:\s*"([^"]*)"/g;
    let m;
    while ((m = regex.exec(content)) !== null) {
      const camelKey = m[1].replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      pairs.push(camelKey + ':' + JSON.stringify(m[2]));
    }
    return 'style={{' + pairs.join(',') + '}}';
  }
  return match;
});

fs.writeFileSync('src/App.jsx', app, 'utf8');

const check = fs.readFileSync('src/App.jsx', 'utf8');
const bad = check.match(/style=\{"[^"]*"\}/g);
console.log('Remaining bad styles:', bad ? bad.length : 0);
if (bad && bad.length > 0) {
  bad.slice(0, 5).forEach(b => console.log(' ', b.substring(0, 80)));
}
