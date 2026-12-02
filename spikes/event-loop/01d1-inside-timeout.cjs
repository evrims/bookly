// PREDICTION (before running):
// timeout 1, timeout from timeout, immediate from timeout
// ACTUAL:
// timeout 1, immediate from timeout, timeout from timeout
// WHY (stops + queues):
// Looks like immediate behaves same against setTimeout as if we call both in a fe.readFile callback?
setTimeout(() => {
  console.log('timeout 1');
  setTimeout(() => console.log('timeout from timeout'), 0);
  setImmediate(() => console.log('immediate from timeout'));
}, 0);