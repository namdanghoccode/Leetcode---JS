const prompt = require("prompt-sync");

let longestCommonPrefix = function (strs){
    let result = "";
    for(let i = 0; i < strs[0].length; i++){
        let char = strs[0][i];
        for(let j = 1; j < strs.length; j++){
            if(i >= strs[j].length || char != strs[j][i]){
                return result
            }
        }
        result += char;
    }
    return result;
};

let input = prompt();
let strs = input().split(" ");
let ans = longestCommonPrefix(strs);
console.log(ans);