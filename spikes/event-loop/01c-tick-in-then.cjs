// PREDICTION (before running):
// tick 1, tick 2, then 1, tick from tick 1, then from tick 1
// ACTUAL:
// tick 1
// tick 2
// tick from tick 1
// then 1
// then from tick 1
// WHY (stops + queues):
// NextTick gets first queue callback, "tick 1" is written first.
// Tick2 is the second callback which is added to the nextTick queue as second item.
// Then nextTicks callback also adds a 3. item to the nextTick queue. 
// All these queue items should run and nextTick queue should be emptied before continue with the 
// promise queue
// Since then 1 is added th the promise queue from main script it has prio to then from tick 1 (added as second item.)

process.nextTick(() => {
  console.log('tick 1');
  Promise.resolve().then(() => console.log('then from tick 1'));
  process.nextTick(() => console.log('tick from tick 1'));
});
process.nextTick(() => console.log('tick 2'));
Promise.resolve().then(() => console.log('then 1'));