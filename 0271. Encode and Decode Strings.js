const prompt = require("prompt-sync")();

function encode(str) {
    let encodedStr = "";
    for(let s of str){
        encodedStr += s.length + "#" + s;
    }
    return encodedStr;
}

function decode(str) {
    let i = 0;
    let ans = []
    while(i < str.length) {
        let j = i;
        while(str[j] !== '#') {
            j++;
        }
        let length = parseInt(str.substring(i, j));
        i = j + 1;
        j = i + length;
        ans.push(str.substring(i, j));
        i = j;
    }
    return ans;
}

let str = prompt().split(" ");
let encodedStr = encode(str);
console.log(encodedStr)
let decodedStr = decode(encodedStr);
console.log(decodedStr);


