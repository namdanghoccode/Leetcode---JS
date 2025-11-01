const prompt = require("prompt-sync")();

var searchInsert = function(nums, target) {
    let l = 0, r = nums.length - 1;
    while(l <= r) {
        let m = Math.floor((l + r) / 2);
        if(nums[m] === target) return m;
        if(nums[m] > target) r = m - 1;
        else l = m + 1;
    }
    return l;
};

let input = prompt();
let nums = input.split(" ").map(Number);
let target = Number(prompt());
let ans = searchInsert(nums, target);

console.log(ans);