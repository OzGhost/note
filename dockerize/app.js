const http = require('http');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;
  const pathname = url ? url.split('?')[0] : '/';

  if (method === 'GET' && pathname === '/api/v1/hello') {
    const id = crypto.randomInt(1, 1_000_000);
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Hi hello from the server id=${id}`);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
