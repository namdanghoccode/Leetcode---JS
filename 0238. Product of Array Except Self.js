const prompt = require("prompt-sync")();

let arr = prompt().split(" ").map(Number);


// Cach 1: Brute force
function bruteForce() {
    var productExceptSelf = function(nums) {
        const n = nums.length;
        let ans = [];
        for(let i = 0; i < n; i++) {
            let product = 1;
            for(let j = 0; j < n; j++){
                if(i == j) continue;
                product *= nums[j];
            }
            ans.push(product);
        }
        return ans;
    };

    let ans = productExceptSelf(arr);
    console.log(ans);
}

// Cach 2: Division
function division() {
    var productExceptSelf = function(nums) {
        const n = nums.length;
        let product = 1;
        let zeroCount = 0;
        for(let num of nums){
            if(num === 0) zeroCount++;
            else product *= num;
        }

        let ans = new Array(n).fill(0);

        if(zeroCount > 1) return ans;

        for(let i = 0; i < n; i++) {
            if(zeroCount > 0) {
                ans[i] = (nums[i] === 0 ? product : 0);
            } else {
                ans[i] = product / nums[i];
            }
        }

        return ans;
    }

    let ans = productExceptSelf(arr);
    console.log(ans);
}

// Cach 2: Tính tích của tất cả các số bên trái i và bên phải của i
function prefixAnndSuffix() {
    var productExceptSelf = function(nums) {
        let n = nums.length;
        let res = new Array(n);
        let pre = new Array(n);
        let suf = new Array(n);

        pre[0] = 1;
        for(let i = 1; i < n; i++) {
            pre[i] = pre[i - 1] * nums[i - 1];
        }

        suf[n - 1] = 1;
        for(let i = n - 2; i >= 0; i--) {
            suf[i] = suf[i + 1] * nums[i + 1];
        }

        for(let i = 0; i < n; i++){
            res[i] = pre[i] * suf[i];
        }

        return res;
    }

    const ans = productExceptSelf(arr);
    console.log(ans);
}

//bruteForce();
//division();
prefixAnndSuffix();


