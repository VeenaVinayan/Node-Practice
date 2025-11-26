const EventEmitter = require('events');

class NewLogger extends EventEmitter {
     log(value){
        console.log("Log --",value);
        this.emit("greet","Node.js")
     }
}
const emitter = new NewLogger();

emitter.on("greet",(data) =>{
     console.log("Hello, Good Morning ..",data)
});

emitter.log("Server started");