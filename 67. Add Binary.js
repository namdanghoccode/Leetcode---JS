const prompt = require("prompt-sync")();

var addBinary = function(a, b) {
    let result = "";
    let carry = 0;

    let i = a.length - 1;
    let j = b.length - 1;
    while(i >= 0 || j >= 0 || carry > 0){
        let sum = carry;
        if(i >= 0){
            sum += Number(a[i]);
            --i;
        }
        if(j >= 0){
            sum += Number(b[j]);
            --j;
        }

        result = (sum % 2) + result;
        carry = Math.floor(sum / 2);
    }
    return result;
};

let a = prompt();
let b = prompt();
let ans = addBinary(a, b);
console.log(ans);