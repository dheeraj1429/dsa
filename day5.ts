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

function previousSmaller(nums: Array<number>): Array<number> {
  if (nums.length === 0 || nums.length === 1) {
    return [-1];
  }
  let res: Array<number> = [-1];
  let stack: Array<number> = [nums[nums.length - 1]];
  for (let i = 1; i < nums.length; i++) {
    if (stack[stack.length - 1] > nums[i]) {
      while (stack.length > 0 && stack[stack.length - 1] > nums[i]) {
        stack.pop();
      }
      if (stack.length > 0) {
        res.push(stack[stack.length - 1]);
      } else {
        res.push(-1);
      }
    } else {
      res.push(stack[stack.length - 1]);
    }
    stack.push(nums[i]);
  }
  return res;
}
console.log(previousSmaller([3, 1, 0, 8, 6]));

function nextGreaterElements(nums: number[]): number[] {
  let res: number[] = [];
  let st: number[] = [];
  let length = nums.length;
  nums = [...nums, ...nums];
  console.log(nums);
  const top = () => (st.length > 0 ? st[st.length - 1] : -1);
  for (let i = nums.length - 1; i >= 0; i--) {
    if (nums[i] >= top()) {
      while (st.length > 0 && nums[i] >= top()) {
        st.pop();
      }
      if (st.length > 0 && nums[i] < top()) {
        res[i] = top();
      } else {
        res[i] = -1;
      }
    } else {
      res[i] = top();
    }
    if (nums[i] > top()) {
      st.push(nums[i]);
    }
  }
  // return res.slice(0, length);
  return res;
}

console.log(nextGreaterElements([1, 2, 1]));

function trap(height: number[]): number {
  let res: number = 0;
  let rMax: number[] = [];
  let lMax: number[] = [];
  let st: number[] = [];
  const top = () => (st.length > 0 ? st[st.length - 1] : -1);
  for (let i = height.length - 1; i >= 0; i--) {
    if (height[i] >= top()) {
      while (st.length > 0 && height[i] >= top()) {
        st.pop();
      }
      rMax[i] = top();
    } else {
      rMax[i] = top();
    }
    if (height[i] > top()) {
      st.push(height[i]);
    }
  }
  while (st.length > 0) {
    st.pop();
  }
  for (let i = 0; i < height.length; i++) {
    if (height[i] >= top()) {
      while (st.length > 0 && height[i] >= top()) {
        st.pop();
      }
      lMax[i] = top();
    } else {
      lMax[i] = top();
    }
    if (height[i] > top()) {
      st.push(height[i]);
    }
  }
  for (let i = 0; i < height.length; i++) {
    if (lMax[i] === -1 || rMax[i] === -1) {
      continue;
    }
    let minVal = Math.min(lMax[i], rMax[i]);
    res += minVal - height[i];
  }
  return res;
}

console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]));
