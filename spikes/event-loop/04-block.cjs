const http = require('node:http');

function burnCpu(ms) {
    let startTime = performance.now();
    while (ms > performance.now() - startTime) {
    } 
  // TODO: keep the thread busy for `ms` milliseconds, synchronously
}

const server = http.createServer((req, res) => {
    if (req.url === '/fast') {
    res.end('fast\n');
    return;
  }
  if (req.url === '/slow') {
      // TODO: burn ~3000 ms, then respond
      burnCpu(3000);
      res.end('slow\n');
    return;
  }
  res.statusCode = 404;
  res.end();
});

server.listen(3000, () => console.log('listening on :3000'));