// const {parentPort } = require('worker_threads');

// let sum = 0;
// for(let i=1;i<100;i++){
//      sum+=i;
// }
// parentPort.postMessage(`Heloo I am Worker ${sum}`);

// parentPort.on('message',(msg) =>{
//     console.log('Message from Main ::',msg);
// })

const { parentPort} = require("worker_threads");

parentPort.on("message",(data) =>{
    let sum=0;
    for(let i=1;i<data*10000;i++){
        sum+=i;
    }
    parentPort.postMessage(sum);
});