const fs = require('fs');

const buffer = Buffer.from("Veena");

console.log(buffer);

let buf = Buffer.alloc(30);

fs.writeFileSync('one.txt',buf)
console.log("Buffer value ::",buf);
buf = "Veena Vinayan";

console.log(buf.toString())