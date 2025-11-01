const prompt = require("prompt-sync")

// time complexity O(log(n))
let isPalindrome = function (x) {
    if(x < 0 || x % 10 == 0 && x != 0){
        return false;
    }

    let str = x.toString();
    let reversedStr = str.split("").reverse().join("");

    return str === reversedStr;

}

let input = prompt();
let x = Number(input());
let ans = isPalindrome(x);
console.log(ans);