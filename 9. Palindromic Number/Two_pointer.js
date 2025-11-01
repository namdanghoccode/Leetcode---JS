const prompt = require("prompt-sync");

// time complexity O(log(n))
let isPalindrome = function (x){
    let str = x.toString();
    let l = 0, r = str.length - 1;
    while(l <= r){
        if(str[l] != str[r]) return false;
        l++; r--;
    }

    return true;
}

let input = prompt();
let x = Number(input());
let ans = isPalindrome(x);
console.log(ans);