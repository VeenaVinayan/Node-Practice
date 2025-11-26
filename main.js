// const { Worker } = require('worker_threads');

// const worker = new Worker('./worker.js');

// worker.on('message',(msg) =>{
//     console.log('Message from Worker ::',{msg});
// })

// worker.postMessage('Hello Worker');

const { Worker } = require('worker_threads');

const worker = new Worker('./worker.js');

worker.on("message",(data)=>{
    console.log("Data value ::",data);
});

worker.postMessage(20);

