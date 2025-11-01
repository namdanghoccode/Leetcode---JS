const prompt = require("prompt-sync")

function solve1 () {
    let isPalindrome = function (x){
        let num = x;

        if(x < 0 || x % 10 === 0 && x !== 0){
            return false;
        }

        let reversed = 0;
        while(x){
            let lastDigit = x % 10;
            reversed = reversed * 10 + lastDigit
            x = Math.floor(x / 10);
        }

        return num == reversed;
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


