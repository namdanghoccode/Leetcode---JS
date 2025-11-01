const prompt = require("prompt-sync")();

// Time complexity: O(n^2)
let twoSum = (nums, target) => {
    let ans = [];

    let n = nums.length;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (nums[i] + nums[j] == target) {
                ans.push(i);
                ans.push(j);
                return ans;
            }
        }
    }

    return ans;
};


let input = prompt();
let arr = input.split(" ").map(Number);
let target = Number(prompt());


let ans = twoSum(arr, target);
console.log(ans);
