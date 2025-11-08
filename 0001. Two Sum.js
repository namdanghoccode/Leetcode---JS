const prompt = require("prompt-sync")

function solve1 () {
    let twoSum = function (x){
        for (let i = 0; i < nums.length; i++) {
            for (let j = i + 1; j < nums.length; j++) {
                if (nums[i] + nums[j] === target) {
                    return [i, j];
                }
            }
        }
        return [];
    }

    let input = prompt();
    let x = Number(input());
    let ans = isPalindrome(x);
    console.log(ans);
}

function solve2 () {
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
}

function solve3 () {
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
}

solve1();
//solve2();
//solve3();


