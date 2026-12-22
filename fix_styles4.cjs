const fs = require('fs');

let app = fs.readFileSync('src/App.jsx', 'utf8');

// Fix all remaining style={\"...\"} patterns where the content has : but no ;
// These are JSON-style objects like {"color":"var(--color-ink)"}
app = app.replace(/style=\{"([^"]+)"\}/g, (match, content) => {
  // content is like color":"var(--color-ink) or background":"var(--color-cream)
  const parts = content.split('","');
  const obj = {};
  parts.forEach(part => {
    const colonIdx = part.indexOf(':');
    if (colonIdx > -1) {
      const prop = part.substring(0, colonIdx).replace(/^"/, '').trim();
      const val = part.substring(colonIdx + 1).replace(/"$/, '').trim();
      const camelProp = prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      obj[camelProp] = val;
    }
  });
  return 'style=' + JSON.stringify(obj);
});

fs.writeFileSync('src/App.jsx', app, 'utf8');

const check = fs.readFileSync('src/App.jsx', 'utf8');
const bad1 = check.match(/style=\{"[^"]+"\}/g);
const bad2 = check.match(/style="[^"]+"/g);
console.log('Remaining style={""}:', bad1 ? bad1.length : 0);
console.log('Remaining style="":', bad2 ? bad2.length : 0);
