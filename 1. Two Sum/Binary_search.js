const prompt = require("prompt-sync")();

// time complexity: O(nlog(n))
let twoSum = (nums, target) => {
    let tmp = nums.map((val, idx) => [val, idx]);
    let n = nums.length;

    tmp.sort((a, b) => a[0] - b[0]);

    let num1; let num2;

    let l = 0, r = n -1;
    while(l < r){
        let sum = tmp[l][0] + tmp[r][0];
        if (sum === target) {
            return [tmp[l][1], tmp[r][1]];
        } else if (sum < target) {
            l++;
        } else {
            r--;
        }
    }

    return [];
}

let input = prompt();
let nums = input.split(" ").map(Number);
let target = Number(prompt());

let ans = twoSum(nums, target);
console.log(ans)