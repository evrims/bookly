// PREDICTION (before running):
// script start, script end, tick, work start, after await 1, after await 2, then, resolve, timeout
// ACTUAL:
//script start
/* work start
script end
tick
after await 1
then
timeout
after await 2
work done */
// WHY (stops + queues):
//script start is clear sync code
//then work is called without "await", so its also called sync that is the trick
//"work start"
//script end
//then next tick
//await null does nothing so after await is written
// the rest is not 100% clear 

async function work() {
  console.log('work start');
  await null;
  console.log('after await 1');
  await new Promise((resolve) => setTimeout(resolve, 0));
  console.log('after await 2');
}

console.log('script start');
setTimeout(() => console.log('timeout'), 0);
work().then(() => console.log('work done'));
Promise.resolve().then(() => console.log('then'));
process.nextTick(() => console.log('tick'));
console.log('script end');