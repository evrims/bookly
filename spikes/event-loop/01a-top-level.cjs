// PREDICTION (before running):
// A, F, E, D, B or C not deterministic
// ACTUAL:
// A, F, E, D, B or C not deterministic
// WHY (stops + queues):
//A and F first because sync
//next is E, 
console.log('A');
setTimeout(() => console.log('B'), 0);
setImmediate(() => console.log('C'));
Promise.resolve().then(() => console.log('D'));
process.nextTick(() => console.log('E'));
console.log('F');