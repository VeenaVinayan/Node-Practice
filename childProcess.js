const { fork, spawn, exec, execFile} = require('child_process');

// runs command in a shell and burffer the ouput then retured in a callback function

exec('node -v',(error,stdout,stderr) =>{
     if(error) console.log('Error occured !');
     console.log("Result :: exec :::",stdout)
});

// run a specific executable file directly

execFile('node',['cryptoM.js'],(error,stdout,stderr) =>{
    if(error) console.log('Error occured !');
    else console.log('Result :: execFile :::',stdout);
});


// launches a new process and stream the output

const p1 = spawn('node',['-v']);

p1.stdout.on('data',(data) =>{
    console.log(data);
});

p1.stderr.on('data',(data) =>{
     console.log('Error ::',data);
})

p1.on('close',(data) =>{
    console.log("Code :::",data);
})

const child= fork('./child.js');

child.on("data" ,(data) =>{
    console.log("Data received from ::",data);
});

child.send("Helloo child...");