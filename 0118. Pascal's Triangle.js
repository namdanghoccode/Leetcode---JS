const prompt = require("prompt-sync")();

var generate = function(numRows) {
    let triangle = [[1]];

    for(let i = 1; i < numRows; i++){
        let currentRow = [1];
        for(let j = 1; j < i; j++){
            let num = triangle[i-1][j-1] + triangle[i-1][j];
            currentRow.push(num);
        }
        currentRow.push(1);
        triangle.push(currentRow);
    }
    return triangle;
};

let numRows = Number(prompt());
let ans = generate(numRows);
console.log(ans);