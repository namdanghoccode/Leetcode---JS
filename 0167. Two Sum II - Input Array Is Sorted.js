const prompt = require("prompt-sync")();

let arr = prompt().split(",").map(Number);
let target = Number(prompt());

// Cach 1: Brute Force O(n^2)
function bruteForce() {
    var twoSum = function(numbers, target) {
        const n = numbers.length;
        for(let i = 0; i < n - 1; i++) {
            for(let j = i + 1; j < n; j++) {
                if(numbers[i] + numbers[j] === target) {
                    return [i + 1, j + 1];
                }
            }
        }
        return null;
    };
}

// Cach 2: Binary search O(nlogn)
function binarySearch() {
    var twoSum = function(numbers, target) {
        const n = numbers.length;

        for(let i = 0; i < n; i++) {
            let l = i + 1;
            let r = n - 1;
            let newTarget = target - numbers[i];

            while(l <= r) {
                let m = Math.floor((l + r) / 2) ;
                console.log(l, r, m);
                if(numbers[m] === newTarget) return [i + 1, m + 1];
                if(numbers[m] > newTarget) --r;
                else ++l;
            }
        }

        return []
    }

    let ans = twoSum(arr, target);
    console.log(ans);
}

// Cach 3: Hash Table O(n)
function hashTable() {
    var twoSum = function(numbers, target) {
        let n = numbers.length;
        let map = new Map();

        for(let i = 0; i < n; i++) {
            map.set(numbers[i], i);
        }

        for(let i = 0; i < n; i++){
            let tempTarget = target - numbers[i];
            if(map.has(tempTarget)){
                return [i + 1, map.get(tempTarget) + 1];
            }
        }

        return [];
    }

    let ans = twoSum(arr, target);
    console.log(ans);
}

// Cach 4: Two pointer O(n)
function twoPointer() {
    var twoSum = function(numbers, target) {
        let l = 0, r = numbers.length - 1;
        while(l < r) {
            let sum = numbers[l] + numbers[r];
            if(sum === target) return [l + 1, r + 1];
            else if(sum > target) --r;
            else ++l;
        }
        return [];
    }

    let ans = twoSum(arr, target);
    console.log(ans);
}

//bruteForce();
//binarySearch();
//hashTable();
twoPointer();