const prompt = require("prompt-sync")();

class ListNode {
    constructor(value) {
        this.value = value;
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
        res += cur.value + " -> ";
        cur = cur.next;
    }

    console.log(res + "null");
}

var deleteDuplicates = function(head) {
    let cur = head;
    while(cur && cur.next) {
        if(cur.value === cur.next.value) {
            cur.next = cur.next.next;
        } else {
            cur = cur.next;
        }
    }

    return head;
};

let arr = prompt().split(" ").map(Number);
let list1 = createList(arr);

let ans = deleteDuplicates(list1);
console.log(ans);
printList(ans);