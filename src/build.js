// Writes the static build of the test application into dist/.
const fs = require('node:fs');
const path = require('node:path');
const out = path.join(__dirname, '..', 'dist');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), '<!doctype html><title>Trailhead test app</title><h1>Trailhead test app</h1>\n');
console.log('built dist/index.html');
