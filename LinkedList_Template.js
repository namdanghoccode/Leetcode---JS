class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    addFirst(value) {
        const newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }

    addLast(value) {
        const newNode = new Node(value);
        if(!this.head){
            this.head = new Node(value);
        } else {
            let current = this.head;
            while(current.next != null){
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
    }

    insertAt(value, idx) {
        if(idx < 0 || idx > this.size) return console.log("Vị trí không hợp lệ!");
        if(idx === 0) return this.addFirst(value);

        const newNode = new Node(value);
        let current = this.head;
        for(let i = 0; i < idx - 1; i++){
            current = current.next;
        }
        newNode.next = current.next;
        current.next = newNode;
        this.size++;
    }

    removeFirst() {
        if(!this.head) return null;
        const val = this.head.value;
        this.head = this.head.next;
        this.size--;
        return val;
    }

    removeLast() {
        if(!this.head) return null;
        if(!this.head.next) {
            this.removeFirst();
        }

        let current = this.head;
        while(current.next.next != null){
            current = current.next;
        }
        const val = current.next.value;
        current.next = null;
        this.size--;
        return val;
    }

    removeAt(idx) {
        if (index < 0 || index >= this.size) return console.log("Vị trí không hợp lệ!");
        if (index === 0) return this.removeFirst();

        let current = this.head;
        for(let i = 0; i < idx - 1; i++) {
            current = current.next;
        }
        const val = current.next.value;
        current.next = current.next.next;
        this.size--;
        return val;
    }

    search(value) {
        let current = this.head;
        let idx = 0;
        while(current) {
            if(current.value === value) return idx;
            current = current.next;
            idx++;
        }
        return -1;
    }

    print() {
        let current = this.head;
        let result = "";
        while(current) {
            result += current.value + " -> ";
            current = current.next;
        }
        console.log(result + "null");
    }
}

