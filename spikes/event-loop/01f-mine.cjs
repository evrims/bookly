const fs = require("node:fs");
const { default: path } = require("node:path");

// PREDICTION (before running):
// sync1, sync3, then, sync2, in readfile, immediate, timeout
// ACTUAL:
// 
// WHY (stops + queues):

console.log('sync1');
Promise.resolve().then(() => console.log('then'));
fs.readFile(path.join(__dirname, "test.txt") , (err, data) => {
    console.log('sync2');
    Promise.resolve().then(() => console.log('in readfile'));
    setImmediate(() => console.log("immediate"));
    setTimeout(() => console.log("timeout"), 0);
});

console.log('sync3');


