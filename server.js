const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const root = __dirname;

http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('ok');
  }

  if (req.url === '/site.payload.gz.b64') {
    return fs.readFile(path.join(root, 'site.payload.gz.b64'), (err, data) => {
      if (err) {
        res.writeHead(500);
        return res.end('Bundle unavailable');
      }
      res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
        'X-Content-Type-Options': 'nosniff'
      });
      res.end(data);
    });
  }

  fs.readFile(path.join(root, 'index.html'), (err, data) => {
    if (err) {
      res.writeHead(500);
      return res.end('Website unavailable');
    }
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(data);
  });
}).listen(process.env.PORT || 3000, '0.0.0.0');
