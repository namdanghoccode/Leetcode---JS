const prompt = require("prompt-sync")();

var containsDuplicate = function(nums) {
    let set = new Set();
    const n = nums.length;

    for(let i = 0; i < n; i++){
        if(set.has(nums[i])) return true;
        set.add(nums[i]);
    }

    return false;
};

let nums = prompt().split(" ").map(Number);
const ans = containsDuplicate(nums);
console.log(ans);