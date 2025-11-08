const prompt = require("prompt-sync")();

let arr = prompt().split(",").map(Number);

// Cach 1: Dung mang prefix va suffix O(n)
function prefixAndSuffix() {
    var maxRight = function (height) {
        const n = height.length;
        const maxR = new Array(n);
        maxR[n - 1] = 0;

        for(let i = n - 2; i >= 0; i--) {
            maxR[i] = Math.max(height[i + 1], maxR[i + 1])
        }

        return maxR;
    }

    var maxLeft = function (height) {
        const n = height.length;
        const maxL = new Array(n);
        maxL[0] = 0;

        for(let i = 1; i < n; i++) {
            maxL[i] = Math.max(height[i - 1], maxL[i - 1]);
        }

        return maxL;
    }

    var trap = function(height) {
        const n = height.length;
        if (n < 3) {
            return 0;
        }

        const maxL = maxLeft(height);
        const maxR = maxRight(height);

        let totalWater = 0;
        for(let i = 0; i < n; i++) {
            const waterLevel = Math.min(maxR[i], maxL[i]);
            const trappedWater = waterLevel - height[i];
            if(trappedWater < 0) continue;
            totalWater += trappedWater;
        }

        return totalWater;
    };

    let ans = trap(arr);
    console.log(ans);
}

// Cach 2: Two pointers
function twoPointers() {
    var trap = function(height) {
        const n = height.length;
        let l = 0, r = n - 1;
        let maxLeft = 0, maxRight = 0;
        let totalWater = 0;
        while(l < r) {
            if(height[l] > maxLeft) {
                maxLeft = height[l];
            }
            if(height[r] > maxRight) {
                maxRight = height[r];
            }
            if(maxLeft < maxRight) {
                totalWater += maxLeft - height[l];
                l++;
            } else {
                totalWater += maxRight - height[r];
                r--;
            }
        }

        return totalWater
    }

    let ans = trap(arr);
    console.log(ans);
}

//prefixAndSuffix()
twoPointers();




