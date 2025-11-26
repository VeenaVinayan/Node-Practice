let arr=[3,1,2,4,5,6,7,8,9,2,1,5,2,10,12,4,3,1,12];

function remove(arr){
    let obj={}
    for(let i=0;i<arr.length;i++){
         if(obj[arr[i]]){
             arr.splice(i,1);
             i--;
         }else{
            obj[arr[i]]=1;
         }
    }
}

remove(arr);
console.log("List ::",arr);