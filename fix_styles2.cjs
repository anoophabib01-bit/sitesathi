const fs = require('fs');

let app = fs.readFileSync('src/App.jsx', 'utf8');

// Fix remaining style="..." and style={"..."} patterns
// Match any style attribute that has a string value (not an object)
app = app.replace(/style=(\{[^}]*\})/g, (match, objStr) => {
  // Check if it's already a proper object (contains unquoted keys)
  if (objStr.includes(':') && !objStr.startsWith('"') && !objStr.startsWith("'")) {
    return 'style=' + objStr;
  }
  // It's a string representation of an object, parse and re-stringify
  try {
    const obj = JSON.parse(objStr);
    return 'style=' + JSON.stringify(obj);
  } catch (e) {
    // If it's a simple string like "color:red", convert to object
    if (objStr.includes(':')) {
      const [prop, val] = objStr.split(':').map(s => s.trim());
      const camelProp = prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      return 'style={{' + JSON.stringify(camelProp).slice(1, -1) + ':' + JSON.stringify(val).slice(1, -1) + '}}';
    }
    return match;
  }
});

fs.writeFileSync('src/App.jsx', app, 'utf8');

// Verify
const check = fs.readFileSync('src/App.jsx', 'utf8');
const remaining = check.match(/style="[^"]*"/g);
const remainingObj = check.match(/style=\{"[^"]*"\}/g);
console.log('Remaining style="...":', remaining ? remaining.length : 0);
console.log('Remaining style={"..."}:', remainingObj ? remainingObj.length : 0);
