const fs = require('fs');

let app = fs.readFileSync('src/App.jsx', 'utf8');

// Fix all style="..." to style={{...}}
app = app.replace(/style="([^"]+)"/g, (match, content) => {
  const parts = content.split(';').filter(s => s.trim());
  const obj = {};
  parts.forEach(part => {
    const [prop, val] = part.split(':').map(s => s.trim());
    if (prop && val) {
      const camelProp = prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      obj[camelProp] = val;
    }
  });
  const objStr = JSON.stringify(obj);
  return 'style=' + objStr;
});

fs.writeFileSync('src/App.jsx', app, 'utf8');
console.log('Fixed style attributes');

const check = fs.readFileSync('src/App.jsx', 'utf8');
const remaining = check.match(/style="[^"]*"/g);
console.log('Remaining string styles:', remaining ? remaining.length : 0);
