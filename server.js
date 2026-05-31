const http = require('http');
const fs = require('fs');
const path = require('path');
const ROOT = '/Users/noanbarbelin/Desktop/ramen';
const types = { '.html':'text/html', '.png':'image/png', '.js':'text/javascript', '.css':'text/css', '.jpg':'image/jpeg' };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const fp = path.join(ROOT, p);
  fs.readFile(fp, (err, data) => {
    if (err) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(fp)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(4321, () => console.log('listening on 4321'));
