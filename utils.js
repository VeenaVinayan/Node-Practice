const util = require('util');
const fs = require('fs');

const name="Veena";
const place="Kochi";
let result = util.format('My name is %s and from %s',name,place);
console.log(result);

const obj= {name:"Veena",place:"Kochi",contact:{phone:{mob:'9497881704'},address:{house:'A1',place:"Kochi"}}};

console.log(util.inspect(obj,{colors:true,depth:null}));

const readFileAsync = util.promisify(fs.readFile);

readFileAsync('input.txt','utf8')
        .then((data) => console.log('Data ::',data))
        .catch((err) => console.log('Error ::',err));

const sayHello = async () => 'Hello';   

const fun = util.callbackify(sayHello);

fun((err,data)=>{
    if(err) console.log('Error occured !!');
    console.log(data);
})

