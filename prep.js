const fs = require('fs');
fs.mkdirSync('www/lib', { recursive: true });
fs.copyFileSync('index.html', 'www/index.html');
['jszip/dist/jszip.min.js', 'mammoth/mammoth.browser.min.js', 'xlsx/dist/xlsx.full.min.js']
  .forEach(p => fs.copyFileSync('node_modules/' + p, 'www/lib/' + p.split('/').pop()));
