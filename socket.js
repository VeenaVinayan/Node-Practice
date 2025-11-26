const net = require("net");

const server = net.createServer((socket) =>{
    console.log("Client connected !");
    socket.on("data",(data) =>{
        console.log("Data received ::",data.toString());
    });
    socket.write("HEllo from Server !!");
});

server.listen(3000,()=> console.log("TCP server running"));