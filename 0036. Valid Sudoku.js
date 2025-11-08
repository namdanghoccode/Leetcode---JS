// Cach 1: Brute Force
function BruteForce() {
    var isValidSudoku = function(board) {
        for(let i = 0; i < 9; i++) {
            let rowSet = new Set();
            for(let j = 0; j < 9; j++) {
                if(board[i][j] === '.') continue;
                if(rowSet.has(board[i][j])) return false;
                rowSet.add(board[i][j]);
            }
        }

        for(let j = 0; j < 9; j++) {
            let colSet = new Set();
            for(let i = 0; i < 9; i++) {
                if (board[i][j] === '.') continue;
                if(colSet.has(board[i][j])) return false;
                colSet.add(board[i][j]);
            }
        }

        for(let square = 0; square < 9; square++) {
            let squareSet = new Set();
            for(let i = 0; i < 3; i++) {
                for(let j = 0; j < 3; j++) {
                    let row = Math.floor(square / 3) * 3 + i;
                    let col = (square % 3) * 3 + j;
                    if (board[row][col] === '.') continue;
                    if(squareSet.has(board[row][col])) return false;
                    squareSet.add(board[row][col]);
                }
            }
        }

        return true;
    }
}

// Cach 2: Hash Table O(n^2)
function hashTable() {
    var isValidSudoku = function(board) {
        let rowSet = [], colSet = [], squareSet = [];

        for(let i = 0; i < 9; i++) {
            rowSet[i] = new Set();
            colSet[i] = new Set();
            squareSet[i] = new Set();
        }

        for(let i = 0; i < 9; i++) {
            for(let j = 0; j < 9; j++) {
                if(board[i][j] === '.') continue;

                let squareNum = Math.floor(i / 3) * 3 + (Math.floor(j / 3));
                let val =  board[i][j];
                if(rowSet[i].has(board[i][j]) || colSet[j].has(board[i][j]) || squareSet[squareNum].has(board[i][j])) {
                    return false;
                }

                rowSet[i].add(board[i][j]);
                colSet[j].add(board[i][j]);
                squareSet[squareNum].add(board[i][j]);
            }
        }

        return true;
    };
}

