//find maximum count of consecutive 1's in an array

let arr = [1,2,1,1,1,3,4,5,9,1,1,4,1,1,3,1];
let max=0;
let count=0;
let prev=true;
for(let i=0;i<arr.length-1;i++){
    if(arr[i]===1){
        count++;
    }else{
        max=Math.max(count,max);
        count=0;
    }
}

console.log("Maximum :: ",max);