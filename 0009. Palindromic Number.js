const prompt = require("prompt-sync")


function solve1() {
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

function solve2() {
    let isPalindrome = function (x) {
        if(x < 0 || x % 10 == 0 && x != 0){
            return false;
        }

        let str = x.toString();
        let reversedStr = str.split("").reverse().join("");

        return str === reversedStr;

    }

    let input = prompt();
    let x = Number(input());
    let ans = isPalindrome(x);
    console.log(ans);
}

function solve3() {
    let isPalindrome = function (x){
        let str = x.toString();
        let l = 0, r = str.length - 1;
        while(l <= r){
            if(str[l] != str[r]) return false;
            l++; r--;
        }

        return true;
    }

    let input = prompt();
    let x = Number(input());
    let ans = isPalindrome(x);
    console.log(ans);
}

solve1();
solve2();
solve3();
