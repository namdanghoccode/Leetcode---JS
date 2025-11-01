const prompt = require("prompt-sync")();

var strStr = function(haystack, needle) {
    let len = needle.length;
    for(let i = 0; i < haystack.length; i++){
        let tmp = haystack.slice(i, i + len);
        if(tmp === needle) return i;
    }
    return -1;
};

let haystack = prompt();
let needle = prompt();
let ans = strStr(haystack, needle);

console.log(ans);
