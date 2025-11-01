const prompt = require("prompt-sync")();

var removeDuplicates = function(nums) {
    let k = 1;
    for(let i = 1; i < nums.length; i++){
        if(nums[i] != nums[i - 1]){
            nums[k] = nums[i];
            k++;
        }
    }
    return k;
};

let input = prompt();
let arr = input.split(" ").map(Number);
let ans = removeDuplicates(arr);

console.log(ans);