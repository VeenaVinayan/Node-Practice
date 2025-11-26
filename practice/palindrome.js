let str ="Veena";

function isPalindrome(str){ 
    for(let left=0,right=str.length-1; left<right;left++,right--){
       if(str[left]!== str[right]) return false;
    }
   return true;
}

console.log(isPalindrome("aba"));
console.log(isPalindrome('okey'))
console.log(isPalindrome("malayalam"));
console.log(isPalindrome("abba"));
console.log(isPalindrome('arc'))
console.log(isPalindrome("madam"));


