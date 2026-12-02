// PREDICTION (before running):
// sync, then 1, then 2, then 3, tick from then 1
// ACTUAL:
// sync, then 1, then 2, then 3, tick from then 1
// WHY (stops + queues):
// If there are promises the event loop empties first this queue before doing going to another queue

Promise.resolve()
  .then(() => {
    console.log('then 1');
    process.nextTick(() => console.log('tick from then 1'));
  })
  .then(() => console.log('then 2'))
  .then(() => console.log('then 3'));
console.log('sync');