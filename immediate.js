console.log("start");

setImmediate(() =>{
     console.log('Immediate ')
});

const p = new Promise((resolve, reject) =>{
     resolve(10);
});
const p1 = Promise.resolve(100);

process.nextTick(() => {
    console.log("Process Next Tick !");
});

p.then((data) => console.log(data));
p.then((data) => console.log(data));
console.log(p1);

console.log("Stop");