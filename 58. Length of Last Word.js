const prompt = require("prompt-sync")();

var lengthOfLastWord = function(s) {
    let arr = s.trim().split(/\s+/);
    return arr[arr.length - 1].length;
};

let s = String(prompt());
let ans = lengthOfLastWord(s);
console.log(ans);