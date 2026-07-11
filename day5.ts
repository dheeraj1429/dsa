// Stack

/**
class Stack<T = number> {
  arr: Array<T>;

  constructor() {
    this.arr = [];
  }

  push(val: T): T {
    this.arr.push(val);
    return val;
  }

  pop(): T | undefined {
    return this.arr.pop();
  }

  top(): T | undefined {
    return this.arr[this.arr.length - 1];
  }

  empty(): boolean {
    return !(this.arr.length > 0);
  }
}

const s = new Stack();
s.push(10);
console.log(s.top());
s.pop();
console.log(s.top());
s.push(10);
console.log(s.empty());
 */

// Stack using linked list
class ListNode {
  val: string | number | null;
  next: ListNode | null;

  constructor(val: string | number | null, next: ListNode | null) {
    this.val = val;
    this.next = next;
  }
}

class List {
  head: ListNode | null;
  size: number;

  constructor() {
    this.head = null;
    this.size = 0;
  }

  pushFront(val: string | number) {
    this.head = new ListNode(val, this.head);
    this.size++;
  }

  popFront() {
    if (this.head) {
      this.head = this.head.next;
      this.size--;
    } else {
      this.head = null;
      this.size = 0;
    }
  }
}

class Stack {
  list: List;

  constructor() {
    this.list = new List();
  }

  push(val: string | number) {
    this.list.pushFront(val);
  }

  pop() {
    this.list.popFront();
  }
}

let s = new Stack();
s.push(10); // O(1)
s.push(30);
s.pop(); // O(1)
console.log(s.list);

class MinStack {
  stack: Array<number> = [];
  minStack: Array<number> = [];
  push(value: number): void {
    this.stack.push(value);
    if (this.minStack.length === 0) {
      this.minStack.push(value);
    } else {
      let topValue = this.minStack[this.minStack.length - 1];
      if (topValue > value) {
        this.minStack.push(value);
      } else {
        this.minStack.push(topValue);
      }
    }
  }
  pop(): void {
    this.minStack.pop();
    this.stack.pop();
  }
  top(): number {
    if (this.stack.length === 0) return -1;
    return this.stack[this.stack.length - 1];
  }
  getMin(): number {
    return this.minStack[this.minStack.length - 1];
  }
}

class StockSpan {
  span: Array<number>;
  stack: Array<number>;
  constructor() {
    this.span = [];
    this.stack = [];
  }

  top(): number {
    return this.stack[this.stack.length - 1];
  }

  perform(prices: Array<number>) {
    this.span.push(1);
    this.stack.push(0);

    for (let i = 1; i < prices.length; i++) {
      if (prices[i] >= this.top()) {
        let temp = this.top();
        while (prices[temp] <= prices[i]) {
          this.stack.pop();
          temp = this.top();
        }
        this.span.push(i - this.top());
        this.stack.push(i);
      } else {
        this.span.push(1);
        this.stack.push(i);
      }
    }
  }
}

let stockSpan = new StockSpan();
stockSpan.perform([100, 80, 60, 70, 60, 75, 85]);
console.log(stockSpan.span, stockSpan.stack);
