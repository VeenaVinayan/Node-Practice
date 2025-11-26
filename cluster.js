
const cluster = require('cluster');
const http = require('http');
const os = require('os');

if(cluster.isMaster){
    const numCPUs  = os.cpus().length;
    console.log(`Master process ${process.pid} is running`);
    console.log(`Forking server for ${numCPUs} CPUs `);
    for(let i=0;i<numCPUs; i++){
        cluster.fork();
    }
    cluster.on('exit',(worker,code,signal) =>{
         console.log(`Worker ${worker.process.pid} died`);
         console.log('Starting a new worker ...');
         cluster.fork();
    });
}else{
    http.createServer((req,res) => {
        res.writeHead(200);
        console.log('For worker');
        res.end(`Handled by worker ${process.pid} \n}`);
    }).listen(3000,() => console.log(`Server Started ..${process.pid}` ));
}
