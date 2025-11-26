//const express = require('express');
const fs = require('fs');

// const app = express();
// const PORT = 7000;
const bf = Buffer.from("Veena Vinayan !");
console.log(bf);
console.log(bf.toString());

const readStream = fs.createReadStream('input.txt','utf-8');
let count = 0;
readStream.on('data',(chunk) =>{
    console.log('Daata::',chunk);
    if(chunk.includes('\n')) count ++;
});
console.log("Lines ::",count);
readStream.on('end',() => console.log('End Streaming !'));

const writeStram = fs.createWriteStream('output.txt');
const writeStream1 = fs.createWriteStream('one.txt');
writeStream1.write("One -1");
writeStream1.write("Two- 2");
writeStream1.write("Three-3");
writeStream1.end();
readStream.pipe(writeStram);

writeStream1.on('finish', () => console.log('Fetch Finished !!'));

// app.listen(PORT,() => console.log("Server is running..."))



