const prompt = require("prompt-sync")();

let arr = prompt().split(",");

// Cach 1: Stack
function stack() {
    var isOperator = (part) => {
        if(part === '+' || part === '-' || part === '*' || part === '/') return true;
        return false;
    }

    var evaluate = (num1, num2, operator) => {
        if(operator === '+') return num1 + num2;
        if(operator === '-') return num1 - num2;
        if(operator === '*') return num1 * num2;
        else return Math.trunc(num1 / num2);
    }

    var evalRPN = function(tokens) {
        const n = tokens.length;
        let stack = [];
        for(let i = 0; i < n; i++) {
            if(!isOperator(tokens[i])) {
                stack.push(Number(tokens[i]));
            } else {
                let num1 = stack.pop();
                let num2 = stack.pop();
                let tmp = evaluate(num2, num1, tokens[i]);
                stack.push(tmp);
            }
        }

        return stack.pop();
    };

    let ans = evalRPN(arr);
    console.log(ans);
}

stack();