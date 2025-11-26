let obj =  [{name: "sai"},{name:"Nang"},{name: "sai"},{name:"Nang"},{name: "111111"}];

let ob2={}
let i=0;
for(let ob of obj){
    if(!ob2[ob]){
        ob2[ob] =1;
    }else{
        obj.splice(i,1);
        i--;
    }
   i++; 
}

console.log(obj);