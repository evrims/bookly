const http = require('node:http');
const {
  pbkdf2Sync,
  pbkdf2
} = require('node:crypto');

function burnCpu(ms) {
    const startTime = performance.now();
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
    
  if (req.url === '/slow-sync') {
    console.log("Sync call start", performance.now());
    const key = pbkdf2Sync('randomsyncsecret', 'salt', 5500000, 64, 'sha512');
    console.log("Sync call end", performance.now());
    res.end('slow-sync\n');
    return;
  }

  if (req.url === '/slow-async') {
    console.log("Async call start", performance.now());
    pbkdf2('randomasyncsecret', 'salt', 5500000, 64, 'sha512', (err, key) => {
      if (err) {
        console.log("Async call ended with error", performance.now());
        res.statusCode(500).end('slow-async error\n')
      } else {
        console.log("Async call end", performance.now());
        res.end('slow-async\n');
      }
      
    })  
    return;
  }
    
  res.statusCode = 404;
  res.end();
});

server.listen(3000, () => console.log('listening on :3000'));


/* # 1) /fast sent 0.5 s after /slow-sync
curl -s -o /dev/null -w "slow-sync: %{time_total}s - %{http_code}\n" localhost:3000/slow-sync &
sleep 0.5
curl -s -o /dev/null -w "fast: %{time_total}s -  %{http_code}\n" localhost:3000/fast
wait

# 2) /fast sent 0.5 s after /slow-async
curl -s -o /dev/null -w "slow-async: %{time_total}s - %{http_code}\n" localhost:3000/slow-async &
sleep 0.5
curl -s -o /dev/null -w "fast: %{time_total}s - %{http_code}\n" localhost:3000/fast
wait

# 3) two /slow-async sent together
curl -s -o /dev/null -w "async A: %{time_total}s - %{http_code}\n" localhost:3000/slow-async &
curl -s -o /dev/null -w "async B: %{time_total}s - %{http_code}\n" localhost:3000/slow-async &
wait */