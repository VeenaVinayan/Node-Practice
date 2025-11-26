const fs = require('fs');
const { promisify } = require('util');
fs.readFile('value.txt',(err,data) =>{
    if(err){
         console.log('Error occured ::',err);
    }
    console.log(` Data :: ${data}`);
});
fs.readFile('one.txt',(err,data) =>{
  if(err){
     console.log("error ::",err);
  }
  console.log(` Data = `,data.toString());
});
const readFile = promisify(fs.readFile);
readFile('three.txt').then((data) => console.log('Data using promisify  ::',data.toString()))
         .catch((err) => console.log('Error ::',err));

async function getFile(){
    const data = await readFile('value.txt');
    console.log('<----->Values are  using function <------>',data.toString());
}         

getFile();