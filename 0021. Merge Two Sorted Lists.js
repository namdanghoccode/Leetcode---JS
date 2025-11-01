const prompt = require("prompt-sync")();

class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

function createList(arr) {
    if (arr.length === 0) return null;
    let head = new ListNode(arr[0]);
    let curr = head;
    for (let i = 1; i < arr.length; i++) {
        curr.next = new ListNode(arr[i]);
        curr = curr.next;
    }
    return head;
}

function printList(head) {
    let curr = head;
    let res = "";
    while (curr) {
        res += curr.val + " -> ";
        curr = curr.next;
    }
    res += "null";
    console.log(res);
}

var mergeTwoLists = function(list1, list2) {
    let dummy = new ListNode(-1);
    let current = dummy;

    while (list1 && list2) {
        if (list1.val <= list2.val) {
            current.next = list1;
            list1 = list1.next;
        } else {
            current.next = list2;
            list2 = list2.next;
        }
        current = current.next;
    }

    while(list1) {
        current.next = list1;
        list1 = list1.next;
        current = current.next;
    }

    while(list2) {
        current.next = list2;
        list2 = list2.next;
        current = current.next;
    }

    return dummy.next;
};


let arr1 = prompt().split(" ").map(Number);
let arr2 = prompt().split(" ").map(Number);

const list1 = createList(arr1);
const list2 = createList(arr2);

const mergeList = mergeTwoLists(list1, list2);
printList(mergeList);