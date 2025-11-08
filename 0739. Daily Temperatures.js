const prompt = require("prompt-sync")();

let arr = prompt().split(",").map(Number);

// Cach 1: Brute force
function bruteForce() {
    var dailyTemperatures = function(temperatures) {
        const n = temperatures.length;
        const res = new Array(n).fill(0);

        for (let i = 0; i < n; i++) {
            let count = 1;
            let j = i + 1;
            while (j < n) {
                if (temperatures[j] > temperatures[i]) {
                    break;
                }
                j++;
                count++;
            }
            count = j === n ? 0 : count;
            res[i] = count;
        }
        return res;
    }

    let ans = dailyTemperatures(arr);
    console.log(ans);
}

// Cach 2: Stack O(n)
function stack() {
    var dailyTemperatures = function(temperatures) {
        const n = temperatures.length;
        let ans = [];
        let stack = [];

        for(let i = 0; i < n; i++) {
            while(stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
                ans[stack[stack.length - 1]] = i - stack[stack.length - 1];
                stack.pop();
            }
            stack.push(i);
        }

        while(stack.length > 0) {
            ans[stack[stack.length - 1]] = 0;
            stack.pop();
        }

        return ans;
    };

    let ans = dailyTemperatures(arr);
    console.log(ans);
}

//bruteForce();
stack();