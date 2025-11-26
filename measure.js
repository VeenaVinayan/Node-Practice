console.time();

const fetchData = () =>{
    return new Promise((resolve,reject) =>{
         setTimeout(()=>{
             resolve(200)
         },5500);
    })
}

fetchData().then((data) =>{
    console.timeEnd();
    console.log("Data is ::",data);
})