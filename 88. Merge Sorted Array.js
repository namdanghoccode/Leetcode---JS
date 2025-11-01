"use strict";

const prompt = require("prompt-sync")();

let merge = function(nums1, m, nums2, n) {
    let i = m - 1;
    let j = n - 1;
    let k = m + n - 1;

    while(i >= 0 && j >= 0) {
        if(nums1[i] >= nums2[j]){
            nums1[k] = nums1[i];
            k--;
            i--;
        } else {
            nums1[k] = nums2[j];
            k--;
            j--;
        }
    }

    while(i >= 0) {
        nums1[k] = nums1[i];
        k--;
        i--;
    }

    while(j >= 0){
        nums1[k] = nums2[j];
        k--;
        j--;
    }

    return nums1;
};

let nums1 = prompt().split(" ").map(Number);
let m = Number(prompt());
let nums2 = prompt().split(" ").map(Number);
let n = Number(prompt());

let ans = merge(nums1, m, nums2, n);
console.log(ans);