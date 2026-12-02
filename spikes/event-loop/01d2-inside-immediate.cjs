// PREDICTION (before running):
// immediate 1, immediate from immediate, timeout from immediate
// ACTUAL:
// immediate 1, immediate from immediate, timeout from immediate
// WHY (stops + queues):
// same logic immediate has prio.

setImmediate(() => {
  console.log('immediate 1');
  setTimeout(() => console.log('timeout from immediate'), 0);
  setImmediate(() => console.log('immediate from immediate'));
});