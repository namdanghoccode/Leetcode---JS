const prompt = require("prompt-sync")();

// time complexity: O(n)
let twoSum = (nums, target) => {
    let ans = [];
    let n = nums.length;
    let map = new Map();

    for(let i = 0; i < n; i++){
        if(map.has(target - nums[i])){
            return [i, map.get(target - nums[i])];
        }
        map.set(nums[i], i);
    }
    return null;
}

let input = prompt();
let nums = input.split(" ").map(Number);
let target = Number(prompt());

let ans = twoSum(nums, target);
console.log(ans)

