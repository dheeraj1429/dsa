/**
 * Binary Number System
 */

const binaryNumber = function (n: number): number {
  let res: number = 0;
  let pow = 1;

  while (n > 0) {
    let rem = n % 2;
    res += rem * pow;
    n = Math.floor(n / 2);
    pow *= 10;
  }

  return res;
};

// console.log(binaryNumber(42));

const binaryToNumber = function (n: number): number {
  let res = 0;
  let pow = 1;
  while (n > 0) {
    let lastNumber = n % 10;
    n = Math.floor(n / 10);
    res += lastNumber * pow;
    pow *= 2;
  }
  return res;
};

// console.log(binaryToNumber(101010));

/**
 * Link list
 */
class LinkListNodeWithOutTail {
  data: number;
  next: LinkListNodeWithOutTail | null;

  constructor(data: number, next: LinkListNodeWithOutTail | null = null) {
    this.data = data;
    this.next = next;
  }
}

class LinkListWithOutTail {
  head: LinkListNodeWithOutTail | null;
  size: number;

  constructor() {
    this.head = null;
    this.size = 0;
  }

  insertFirst(data: number) {
    this.head = new LinkListNodeWithOutTail(data, this.head);
    this.size++;
  }

  removeFirst() {
    this.head = this.head?.next || null;
    if (this.size > 0) {
      this.size--;
    }
  }

  print() {
    let current = this.head;
    while (current) {
      console.log(current.data);
      current = current.next;
    }
  }

  insertLast(data: number) {
    const _node = new LinkListNodeWithOutTail(data, null);
    if (!this.head) {
      this.head = _node;
    } else {
      let current = this.head as LinkListNodeWithOutTail;
      while (current?.next) {
        current = current.next;
      }
      current.next = _node;
    }
    this.size++;
  }

  removeLast() {
    if (!this.head?.next) {
      this.head = null;
      this.size = 0;
    } else {
      let current = this.head;
      while (current.next?.next) {
        current = current.next;
      }
      current.next = null;
      this.size--;
    }
  }

  insert(index: number, data: number) {
    if (index > this.size || index < 0 || index >= this.size) {
      return;
    }
    if (index === 0) {
      this.insertFirst(data);
      return;
    } else {
      let current = this.head as LinkListNodeWithOutTail;
      let target = 0;
      while (target < index - 1) {
        current = current?.next as LinkListNodeWithOutTail;
        target++;
      }
      const _node = new LinkListNodeWithOutTail(data, current?.next);
      current.next = _node;
    }

    this.size++;
  }

  getAt(index: number) {
    if (index < 0 || index > this.size) {
      return null;
    }
    let current = this.head;
    let target = 0;

    while (target < index) {
      target++;
      current = current?.next as LinkListNodeWithOutTail;
    }
    return current?.data;
  }

  removeAt(index: number) {
    if (index < 0 || index > this.size) {
      return null;
    }
    let current = this.head;
    let target = 0;
    let previous: LinkListNodeWithOutTail | null = null;

    if (index === 0) {
      this.head = this.head?.next as LinkListNodeWithOutTail;
      this.size--;
      return;
    }

    while (target < index) {
      target++;
      current = current?.next as LinkListNodeWithOutTail;
      if (!previous) {
        previous = this.head;
      } else {
        previous = previous.next;
      }
    }

    if (previous) {
      previous.next = current?.next as LinkListNodeWithOutTail;
    }
    this.size--;
  }

  clear() {
    this.head = null;
    this.size = 0;
  }
}

// const l1 = new LinkListWithOutTail();
// l1.insertFirst(100);
// l1.insertFirst(200);
// console.log(l1);
// l1.clear();
// console.log(l1);
// l1.print();
// l1.insertLast(10);
// console.log(l1);
// l1.removeLast();
// l1.insert(0, 20);
// console.log(JSON.stringify(l1, null, 2));
// l1.print();
// console.log(l1.getAt(0));
// l1.removeAt(3);
// console.log(l1);

type LinkListDataType = string | number;
type LinkListRefType = LinkListNode | null;

class LinkListNode {
  data: LinkListDataType;
  next: LinkListRefType;

  constructor(data: LinkListDataType, next: LinkListRefType = null) {
    this.data = data;
    this.next = next;
  }
}

class LinkList {
  head: LinkListRefType;
  tail: LinkListRefType;
  size: number;

  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  pushFront(data: LinkListDataType) {
    const _node = new LinkListNode(data, this.head);
    if (this.head === null) {
      this.tail = _node;
    }
    this.head = _node;
    this.size++;
  }

  popFront() {
    if (this.head === null) {
      return;
    }
    if (this.head === this.tail) {
      this.tail = this.head.next;
    }
    this.head = this.head.next;
    this.size--;
  }

  pushBack(data: LinkListDataType) {
    if (this.head === null) {
      this.pushFront(data);
      return;
    }
    const _node = new LinkListNode(data, null);
    if (this.tail) {
      this.tail.next = _node;
      this.tail = _node;
      this.size++;
    }
  }

  popBack() {
    if (this.tail === null) {
      return;
    }

    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
      this.size = 0;
      return;
    }

    let current: LinkListRefType = this.head;
    while (current?.next?.next) {
      current = current.next;
    }
    if (current?.next) {
      current.next = null;
      this.tail = current;
    }
    this.size--;
  }

  reverse() {
    if (!this.head || !this.tail || this.head === this.tail) {
      return;
    }

    let previous: LinkListRefType = null;
    let current: LinkListRefType = this.head;
    let next: LinkListRefType = null;

    while (current) {
      next = current?.next;
      current.next = previous;

      previous = current;
      current = next;
    }
    this.tail = this.head;
    this.head = previous;
  }

  middle() {
    // if (this.size === 0 || this.head === null || this.tail === null) {
    //   return null;
    // }
    // let middle = Math.ceil((this.size - 1) / 2);
    // let current: LinkListRefType = this.head;
    // let start: number = 0;
    // while (start < middle) {
    //   if (current?.next) {
    //     current = current.next;
    //   }
    //   start++;
    // }
    // return current.data;

    let slow: LinkListRefType = this.head;
    let fast: LinkListRefType = this.head;

    while (fast && fast.next) {
      if (slow?.next) {
        slow = slow.next;
      }
      fast = fast.next.next;
    }

    return slow?.data;
  }
}

const l1 = new LinkList();
l1.pushFront(30);
l1.pushFront(20);
l1.pushFront(10);
l1.pushFront(400);
// l1.pushFront(400);
// l1.popFront();s
// l1.popFront();
// l1.popFront();
// l1.popFront();
// l1.pushBack(300);
// console.log(l1);
// l1.popBack();
// l1.reverse();
console.log(l1);
console.log(l1.middle());

function hasCycle(head: LinkListRefType | null): boolean {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    if (slow) {
      slow = slow.next;
    }
    fast = fast.next.next;

    if (slow === fast) {
      return true;
    }
  }

  return false;
}

function detectCycle(head: LinkListRefType | null): LinkListRefType | null {
  let slow: LinkListRefType = head;
  let fast: LinkListRefType = head;
  let hasCycle: boolean = false;
  while (fast && fast.next) {
    if (slow) {
      slow = slow.next;
    }
    fast = fast.next.next;
    if (fast === slow) {
      hasCycle = true;
      break;
    }
  }
  if (!hasCycle) return null;
  slow = head;
  while (slow != fast) {
    if (slow) {
      slow = slow.next;
    }
    if (fast) {
      fast = fast.next;
    }
  }
  return fast;
}
