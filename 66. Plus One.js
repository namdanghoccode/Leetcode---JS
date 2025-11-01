const prompt = require("prompt-sync")();

var plusOne = function(digits) {
    let n = digits.length;
    for(let i = n - 1; i >= 0; i--){
        if(digits[i] + 1 != 10){
            digits[i] += 1;
            return digits;
        } else digits[i] = 0;
    }
    digits.unshift(1);
    return digits;
};

let input = prompt();
let arr = input.split(" ").map(Number);
let ans = plusOne(arr);