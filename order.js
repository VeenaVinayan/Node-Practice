console.log("Begining ...");
setTimeout(()=> console.log("Set Timeout..."),200);
setImmediate(() => console.log("Immediate"));

process.nextTick(()=> console.log("Process Next Tick .."));

Promise.resolve(200).then((data) => console.log("Promsie data ::",data));

console.log("Code end ...");