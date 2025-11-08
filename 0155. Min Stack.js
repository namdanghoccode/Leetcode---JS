// Cach 1: Brute Force O(n)
function bruteForce() {
    var MinStack = function() {
        this.stack = [];
    };

    /**
     * @param {number} val
     * @return {void}
     */
    MinStack.prototype.push = function(val) {
        this.stack.push(val);
    };

    /**
     * @return {void}
     */
    MinStack.prototype.pop = function() {
        this.stack.pop();
    };

    /**
     * @return {number}
     */
    MinStack.prototype.top = function() {
        return this.stack[this.stack.length - 1];
    };

    /**
     * @return {number}
     */
    MinStack.prototype.getMin = function() {
        let temp = [];
        let minNum = Infinity;

        while(this.stack.length > 0) {
            let top = this.stack[this.stack.length - 1];
            this.stack.pop();
            minNum = Math.min(minNum, top);
            temp.push(top);
        }

        for(let i = temp.length - 1; i >= 0; i--) {
            this.stack.push(temp[i]);
        }

        return minNum;
    };
}

// Cach 2: Two stacks O(1)
function twoStacks() {

    var MinStack = function() {
        this.stack = [];
        this.minStack = [];
    };

    /**
     * @param {number} val
     * @return {void}
     */
    MinStack.prototype.push = function(val) {
        if(this.stack.length === 0 || val <= this.minStack[this.minStack.length - 1]) {
            this.minStack.push(val);
        }
        this.stack.push(val);
    };

    /**
     * @return {void}
     */
    MinStack.prototype.pop = function() {
        let poppedVal = this.stack.pop()
        if(poppedVal === this.minStack[this.minStack.length - 1]) {
            this.minStack.pop()
        }
    };

    /**
     * @return {number}
     */
    MinStack.prototype.top = function() {
        return this.stack[this.stack.length - 1];
    }


    /**
     * @return {number}
     */
    MinStack.prototype.getMin = function() {
        return this.minStack[this.minStack.length - 1];
    };
}

// Cach 3: One stack O(1)
function oneStack() {
    var MinStack = function() {
        this.stack = [];
    };

    /**
     * @param {number} val
     * @return {void}
     */
    MinStack.prototype.push = function(val) {
        let currentMin;
        if(this.stack.length === 0) {
            currentMin = val;
        } else {
            let prevMin = this.stack[stack.length - 1].currentMin;
            currentMin = Math.min(prevMin, val);
        }
        this.stack.push({val, currentMin});
    };

    /**
     * @return {void}
     */
    MinStack.prototype.pop = function() {
        return this.stack.pop();
    };

    /**
     * @return {number}
     */
    MinStack.prototype.top = function() {
        return this.stack[this.stack.length - 1].val;
    }


    /**
     * @return {number}
     */
    MinStack.prototype.getMin = function() {
        return this.stack[this.stack.length - 1].currentMin;
    };
}