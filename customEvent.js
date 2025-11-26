// const EventEmitter = require('events');

// const eventEmitter = new EventEmitter();

// eventEmitter.on('greet',(name) =>{
//     console.log("Hello ,Good Morning ",name);
// });


// eventEmitter.on('greet',remove);

// eventEmitter.emit('greet',"Veena");
// eventEmitter.emit('greet',"Veena");
// function remove(){
//     console.log('Remove Event Listener !!');
// }
// eventEmitter.removeListener('greet',remove);


// eventEmitter.emit('greet',"Veena");

const EventEmitter = require('events');
const eventEmitter = new EventEmitter();

function remove() {
    console.log('Remove Event Listener !!');
}

eventEmitter.on('greet', (name) => {
    console.log("Hello, Good Morning", name);
});



eventEmitter.emit('greet', "Veena");
eventEmitter.emit('greet', "Veena");
eventEmitter.on('greet', remove);
eventEmitter.removeListener('greet', remove);

eventEmitter.emit('greet', "Veena");
