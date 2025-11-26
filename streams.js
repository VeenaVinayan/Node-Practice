// const fs = require('fs');

// const readable = fs.createReadStream('input.txt','utf8');

// readable.on('data',(stdin,stdout,stderr) =>{
//      if(stderr){
//          console.log('Error occured !');
//      }
//      console.log('Data is ',stdout);
// });

// readable.on('end',() =>{
//     console.log('End of streaming');
// });

// const writeable = fs.createWriteStream('two.txt');

// readable.pipe(writeable);

// writeable.on('end',(stdout) =>{
//     console.log(stdout);
// })

// const fs = require('fs');

// const readable = fs.createReadStream('input.txt', { encoding: 'utf8' });

// const writable = fs.createWriteStream('two.txt');

// // Read data chunks
// readable.on('data', (chunk) => {
//   console.log('Data received:', chunk);
// });

// // Handle read end
// readable.on('end', () => {
//   console.log('End of reading stream');
// });

// readable.on('error', (err) => {
//   console.error('Error while reading:', err.message);
// });

// readable.pipe(writable);

// writable.on('finish', () => {
//   console.log('Writing completed successfully!');
// });

// writable.on('error', (err) => {
//   console.error('Error while writing:', err.message);
// });

const fs = require('fs');

const readable = fs.createReadStream('two.txt','utf8');

const writeable = fs.createWriteStream('three.txt');

readable.on('data',(chunk) =>{
   console.log(' Data is ::',chunk);
});
readable.on('end',() =>{
    console.log('End of the Sttreaming ....')
});

readable.pipe(writeable);

writeable.on('error',(err) =>{
    console.log('Error occured ::',err.message);
});

writeable.on('finish',()=>{
   console.log("Finish streaming ::");
});