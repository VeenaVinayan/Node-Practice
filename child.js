// const { spawn, exec , execFile, fork } = require('child_process');

// const child = spawn('cmd.exe', ['/c', 'dir']);   // Spawn 

// child.stdout.on('data', (data) => {
//   console.log(`Output: ${data}`);
// });

// child.on('close', (code) => {
//   console.log(`Process closed with code: ${code}`);
// });


// exec('echo Hello, Developer!', (error, stdout, stderr) => {   //exec
// if (error) {
// console.error(`Error: ${error.message}`);
// return;
// }
// console.log(`Child Process Output:\n${stdout}`);
// });


// execFile('node', [' --version'], (error, stdout, stderr) => {   //execFile
// if (error) {  
// console.error(`Error: ${error.message}`);
// return;
// }
// console.log(`Node.js Version: ${stdout}`);
// });

// const cd = fork("./childP.js");


// cd.send({task:10,signal:'start'});

// cd.on('message',(msg) =>{
//     console.log('The message ...',msg)
// });

const { fork, spawn, exec, execFile } = require('child_process');
const { stdout } = require('process');

const cd = spawn('cmd.exe',['ipconfig']);

cd.stdout.on('data',(data) =>{
        console.log("Result of spawn ::",data.toString('utf8'));
});

exec('node -v',(err,stdout,stderr) =>{
    if(err) console.log('Error occured !');
    console.log("REsult ::",stdout)
})

execFile('node',['--version'],(err,stdout) =>{
    console.log('REsult of execFile ->',stdout);
})

const child = fork("./childP.js");

child.send({msg:"Start excecuting",task:200});

child.on("msg",(data) =>{
    console.log("Data from Child Process !!");
})
