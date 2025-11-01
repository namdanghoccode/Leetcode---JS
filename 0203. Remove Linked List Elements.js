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

var removeElements = function(head, val) {
    let dummy = new ListNode(-1);
    dummy.next = head;
    let cur = dummy;
    while(cur.next != null) {
        if(cur.next.val === val){
            cur.next = cur.next.next;
        } else {
            cur = cur.next;
        }
    }

    return dummy.next;
};

let arr = prompt().split(" ").map(Number);
let val = Number(prompt());

let list = createList(arr);

let ans = removeElements(list, val);
printList(ans);