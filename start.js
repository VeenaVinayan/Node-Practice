const express = require('express');

const app = express();
const rateLimitMap = new Map();

const rateLimiter = (req,res,next) =>{
   const ip = req.ip;
   const startTime = Date.now();

   if(!rateLimitMap.has(ip)){
      rateLimitMap.set(ip,{count:1,startTime:startTime});
      return next();
   }; 
   const requestedData = rateLimitMap.get(ip);
   const duration = (startTime - requestedData.startTime ) /1000;

   if(duration<60){ 
   if(requestedData.count<=5){
      requestedData.count++;
       return next();
   }else{
      res.status(429).json({message:'Exceed Time Limit !!'});
   }
 }else{
    rateLimitMap.set(ip,{count :1, startTime:startTime});
    return next();
 } 
} 

app.use(rateLimiter);

app.get('/',(req,res) =>{
    res.send('Hello World !');
})

app.listen(3000,()=> console.log('Server running!'));