const prompt = require("prompt-sync")

// time complexity O(log(n))
let isPalindrome = function (x){
    let num = x;

    if(x < 0 || x % 10 === 0 && x !== 0){
        return false;
    }

    let reversed = 0;
    while(x){
        let lastDigit = x % 10;
        reversed = reversed * 10 + lastDigit
        x = Math.floor(x / 10);
    }

    return num == reversed;
}

let input = prompt();
let x = Number(input());
let ans = isPalindrome(x);
console.log(ans);