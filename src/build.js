// Writes the static build of the test application into dist/.
const fs = require('node:fs');
const path = require('node:path');
const { page } = require('./app.js');
const out = path.join(__dirname, '..', 'dist');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), page());
console.log('built dist/index.html');
