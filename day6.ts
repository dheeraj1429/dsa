// Queue
// Push -> rear
// pop -> front
// front -> front value

class QueueNode {
  val: number;
  next: QueueNode | null;
  constructor(val: number, next: QueueNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

class Queue {
  head: QueueNode | null;
  tail: QueueNode | null;
  constructor() {
    this.head = null;
    this.tail = null;
  }
  push(val: number) {
    if (this.head === null) {
      this.head = new QueueNode(val);
      this.tail = this.head;
    } else if (this.tail) {
      const _node = new QueueNode(val);
      this.tail.next = _node;
      this.tail = this.tail.next;
    }
  }
  pop() {
    if (this.head === null) return;
    this.head = this.head.next;
    if (this.head === null) {
      this.tail = null;
    }
  }
  front(): number {
    if (this.head === null) return -1;
    return this.head.val;
  }
}

const q = new Queue();
q.push(10);
q.push(20);
q.push(30);
// q.pop()
// q.pop()
// q.pop()
console.log(q);

// class Queue<T> {
//     queue: Array<T> = [];
//     push(val: T) {
//         this.queue.push(val)
//     }
//     pop() {
//         this.queue.shift()
//     }
//     front(): T {
//         return this.queue[0]
//     }
// }

// const q = new Queue<number>()
// q.push(10)
// q.push(30)
// q.push(50)
// q.pop()
// console.log(q.queue)

class CircularQueue {
  queue: number[] = [];
  maxQueueSize = 3;
  currentSize = 0;
  front = -1;
  rear = -1;

  push(data: number) {
    if (this.currentSize === this.maxQueueSize) return;
    this.rear = (this.rear + 1) % this.maxQueueSize;
    this.queue[this.rear] = data;
    this.currentSize++;
  }

  pop() {
    if (this.currentSize === 0) return;
    this.front = (this.front + 1) % this.maxQueueSize;
    this.currentSize--;
  }
}

const cq = new CircularQueue();
cq.push(10);
cq.push(20);
cq.push(30);
cq.pop();
cq.pop();
cq.push(40);
cq.push(50);
cq.push(60);
cq.pop();
cq.push(60);
console.log(cq.queue, cq.front, cq.rear);

class MyCircularQueue {
  currentSize: number;
  queueMaxSize: number;
  queue: number[];
  front: number;
  rear: number;
  constructor(k: number) {
    this.queueMaxSize = k;
    this.currentSize = 0;
    this.queue = new Array(k).fill(-1);
    this.front = -1;
    this.rear = -1;
  }

  enQueue(value: number): boolean {
    if (this.queueMaxSize === this.currentSize) return false;
    if (this.front === -1) {
      this.front = (this.front + 1) % this.queueMaxSize;
    }
    this.rear = (this.rear + 1) % this.queueMaxSize;
    this.queue[this.rear] = value;
    this.currentSize++;
    return true;
  }

  deQueue(): boolean {
    if (this.currentSize === 0) return false;
    this.currentSize--;
    if (this.currentSize === 0) {
      this.front = -1;
      this.rear = -1;
    } else {
      this.front = (this.front + 1) % this.queueMaxSize;
    }
    return true;
  }

  Front(): number {
    if (this.currentSize === 0 || this.front == -1) return -1;
    return this.queue[this.front];
  }

  Rear(): number {
    if (this.currentSize === 0) return -1;
    return this.queue[this.rear];
  }

  isEmpty(): boolean {
    return !(this.currentSize > 0);
  }

  isFull(): boolean {
    return this.queueMaxSize === this.currentSize;
  }
}
