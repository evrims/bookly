
// PREDICTION (before running):
// Start time is written at the beginning, then Microtask console logs writes the times
// After 1 million console.logs the time for the setTimeout callback is written.
// And this time is greater then all Microtasks console.logs
// Start Time: 0.000001
// Counter: 1000000 50 
// ACTUAL:
// Same as predicted
//Start Time:  0.002453000000002703
//Counter: 1000000 56.525655
// WHY (stops + queues):
// recMicrotask() call adds an item into the nextTick queue a callback.
// Eventloop stops and takes it to callstack.
// But then the process.nextTick(recMicrotask) add a new item into the nexttick callback queue.
// And event loop takes this item and it happens 1000000 times.
// After nexttick queue is emptied and no new queue items come in.
// Event loop continues and reaches at the end the timer queue.

let counter = 0;
const start = performance.now();
function recMicrotask() {
    counter++;
    if (counter < 1000000) {
        process.nextTick(recMicrotask);
    }
}
console.log("Start Time: ", performance.now() - start);
setTimeout(() => console.log("Counter: " + counter, performance.now() - start), 0);
recMicrotask();

