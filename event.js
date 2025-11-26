const EventEmitter = require('events');

const myEmitter = new EventEmitter();

myEmitter.on('greet',(name) => {
    console.log(`My name is ${name}`);
});

myEmitter.emit('greet',"Veena");

console.log(myEmitter.listenerCount());

