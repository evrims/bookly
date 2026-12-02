// PREDICTION (before running):
//Will be random
// ACTUAL:
// is random
//Start Time:  0.002755000000000507
//Counter: 153 3.7773949999999985
// WHY (stops + queues):
// Both called from main script. so non deterministic

let counter = 0;
const start = performance.now();
function recMicrotask() {
    counter++;
    if (counter < 1000000) {
        setImmediate(recMicrotask);
    }
}
console.log("Start Time: ", performance.now() - start);
setTimeout(() => console.log("Counter: " + counter, performance.now() - start), 0);
recMicrotask();

