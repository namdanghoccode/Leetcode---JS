const prompt = require("prompt-sync")();

class ListNode {
    constructor(value) {
        this.val = value;
        this.next = null;
    }
}

function createList(arr) {
    if(arr.length === 0) return null;
    let head = new ListNode(arr[0]);
    let cur = head;

    for(let i = 1; i < arr.length; i++) {
        cur.next = new ListNode(arr[i]);
        cur = cur.next;
    }

    return head;
}

function printList(head) {
    let cur = head;
    let res = "";
    while(cur) {
        res += cur.val + " -> ";
        cur = cur.next;
    }

    console.log(res + "null")
}

var reverseList = function(head) {
    let prev = null;
    let cur = head;

    while(cur) {
        let next = cur.next;
        cur.next = prev;
        prev = cur;
        cur = next;
    }

    return prev;
};

let arr = prompt().split(" ").map(Number);
let list = createList(arr);
let ans = reverseList(list);
printList(ans);

