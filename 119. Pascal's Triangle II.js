const prompt = require("prompt-sync")();

var getRow = function(rowIndex) {
    let row = [1];
    for(let i = 1; i <= rowIndex; i++) {
        for(let j = i - 1; j > 0; j--) {
            row[j] = row[j] + row[j - 1];
        }
        row.push(1);
    }
    return row;
};

const rowIndex = Number(prompt());
const ans = getRow(rowIndex);
console.log(ans);
