const prompt = require("prompt-sync");

let isValid = function (s){
    let st = [];
    for(let i = 0; i < s.length; i++){
        if(s[i] == '(' || s[i] == '{' || s[i] == '['){
            st.push(s[i]);
        } else {
            if(st.length == 0) return false;
            let top = st.pop();
            if(s[i] === ")"  && top !== "(" || s[i] === "}"  && top !== "{" || s[i] === "]"  && top !== "[" ){
                return false
            }
        }
    }

    return st.length == 0;
}

let input = prompt();
let s = String(input());
let ans = isValid(s);
console.log(ans);