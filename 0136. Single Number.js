const prompt = require("prompt-sync")();

var singleNumber = function(nums) {
    let ans = nums[0];

    for(let i = 1; i < nums.length; i++) {
        ans = ans ^ nums[i];
    }

    return ans;
};

let input = prompt();
let nums = input.split(" ").map(Number);
let target = Number(prompt());
let ans = searchInsert(nums, target);

console.log(ans);