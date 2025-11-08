const prompt = require("prompt-sync")();

let arr = prompt().split(",").map(Number);

// Cach 1: Sorting O(nlogn)
function sorting() {
    var longestConsecutive = function(nums) {
        if(nums.length === 0) return 0;

        nums = nums.sort((a, b) => a - b);
        const n = nums.length;
        let previousNum = nums[0];
        let len = 1;
        let ans = -1;
        for(let i = 1; i < n; i++) {
            if(nums[i] === previousNum + 1) {
                len++;
            } else if(nums[i] === previousNum) {
                continue;
            } else {
                ans = Math.max(ans, len);
                len = 1;
            }
            previousNum = nums[i];
        }
        ans = Math.max(ans, len);
        return ans;
    };

    let ans = longestConsecutive(arr);
    console.log(ans);
}

// Cach 2: Hash table O(n)
function hashTable() {
    var longestConsecutive = function (nums) {
        if(nums.length === 0) return 0;

        let longestStreak = 0;;
        const set = new Set(nums);
        for(let num of set) {
            if(!set.has(num - 1)){
               let currentStreak = 1;
               let currentNum = num;
               while(set.has(currentNum + 1)) {
                   currentStreak++;
                   currentNum = currentNum + 1;
               }
               longestStreak = Math.max(longestStreak, currentStreak);
            }
        }
        return longestStreak;
    }
    let ans = longestConsecutive(arr);
    console.log(ans);
}

// Cach 3: Brute Force 0(n^2)
function bruteForce() {
    var longestConsecutive = function(nums) {
        let res = 0;
        const store = new Set(nums);
        for (let num of nums) {
            let streak = 0,
                curr = num;
            while (store.has(curr)) {
                streak++;
                curr++;

            }
            res = Math.max(res, streak);
        }
        return res;
    }
}

//sorting();
//bruteForce();
hashTable();