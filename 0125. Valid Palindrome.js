const prompt = require("prompt-sync")();

var isPalindrome = function(s) {
    const tmp1 = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    const tmp2 = tmp1.split('').reverse().join('');
    return tmp1 === tmp2;
};

let s = String(prompt());
console.log(isPalindrome(s));
