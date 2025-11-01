const prompt = require("prompt-sync")();

var removeElement = function(nums, val) {
    let k = 0;
    for(let i = 0; i < nums.length; i++){
        if(nums[i] != val) {
            nums[k] = nums[i];
            ++k;
        }
    }
    return k;
};

let input = prompt();
let arr = input.split(" ").map(Number);