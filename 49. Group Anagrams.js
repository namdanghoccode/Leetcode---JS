const prompt = require("prompt-sync")();

let strs = prompt().split(" ");

// Cach 1: Sorting + Hash table
function solve1() {
    var groupAnagrams = function(strs) {
        let map = new Map();
        for(let str of strs) {
            let tempStr = str.split("").sort().join("");
            if(!map.has(tempStr)){
                map.set(tempStr, []);
            }
            map.get(tempStr).push(str);
        }

        const ans = [];
        for (let arr of map.values()) {
            ans.push(arr);
        }

        return ans;
    };

    let ans = groupAnagrams(strs);
    console.log(ans);
}

// Cach 2: Only Hash table
function solve2() {
    var groupAnagrams = function(strs) {
        let map = new Map();

        for(let str of strs) {
            const count = new Array(26).fill(0);
            for(let c of str) {
                count[c.charCodeAt(0) - "a".charCodeAt(0)]++;
            }
            const key = count.join(",");
            if(!map.has(key)) {
                map.set(key, [])
            }
            map.get(key).push(str);
        }

        const ans = [];
        for (let arr of map.values()) {
            ans.push(arr);
        }

        return ans;
    };

    let ans = groupAnagrams(strs);
    console.log(ans);
}


solve1();
solve2()