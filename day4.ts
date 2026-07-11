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

  removeNthNode(n: LinkListDataType) {}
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
// console.log(l1);
// console.log(l1.middle());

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

function mergeTwoSortedArrayWithExtraSpace(a: Array<number>, b: Array<number>) {
  let p1 = 0;
  let p2 = 0;
  let results: Array<number> = [];

  while (p1 < a.length || p2 < b.length) {
    if (a[p1] < b[p2]) {
      results.push(a[p1]);
      p1++;
    } else {
      results.push(b[p2]);
      p2++;
    }
  }

  console.log(results);
}

// mergeTwoSortedArrayWithExtraSpace([1, 2, 3], [2, 5, 6]);

/**
 Do not return anything, modify nums1 in-place instead.
 */
function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  let idx = m + n - 1;
  let i = m - 1;
  let j = n - 1;

  while (i >= 0 && j >= 0) {
    if (nums1[i] >= nums2[j]) {
      nums1[idx] = nums1[i];
      i--;
      idx--;
    } else {
      nums1[idx] = nums2[j];
      idx--;
      j--;
    }
  }

  while (j >= 0) {
    nums1[idx] = nums2[j];
    j--;
    idx--;
  }
}

function removeNthFromEnd(
  head: LinkListRefType | null,
  n: number,
): LinkListRefType | null {
  let slow = head;
  let fast = head;
  if (slow && slow.next == null && n > 0) {
    return null;
  }
  let temp = 0;
  while (temp < n + 1 && fast) {
    fast = fast.next;
    temp++;
  }
  if (temp < n + 1) {
    if (slow) {
      head = slow.next;
    }
    return head;
  }
  while (fast) {
    if (slow) {
      slow = slow.next;
    }
    fast = fast.next;
  }
  if (slow && slow.next) {
    slow.next = slow.next.next;
  }
  return head;
}

// [Naive Approach] Concatenate and Sort - O((n + m) log(n + m)) Time and O(n + m) Space
const mergeTwoSortedArrayWithExtraSpaceAndPointers = function (
  nums1: number[],
  nums2: number[],
): number {
  if (nums1.length === 0 && nums2.length === 1) {
    return nums2[0];
  } else if (nums1.length === 1 && nums2.length === 0) {
    return nums1[0];
  }

  let m = nums1.length - 1;
  let n = nums2.length - 1;
  let i = 0,
    j = 0,
    idx = 0;

  let c: Array<number> = Array(m + n + 2).fill(0);

  while (i <= m || j <= n) {
    if (i > m) {
      c[idx] = nums2[j];
      j++;
    } else if (j > n) {
      c[idx] = nums1[i];
      i++;
    }

    if (nums1[i] >= nums2[j]) {
      c[idx] = nums2[j];
      j++;
    } else if (nums1[i] <= nums2[j]) {
      c[idx] = nums1[i];
      i++;
    }

    idx++;
  }

  let mid = Math.floor(c.length / 2);

  let rightMid = c[mid];

  if (c.length % 2 !== 0) {
    return rightMid;
  } else {
    let leftMid = c[mid - 1];
    return (leftMid + rightMid) / 2;
  }
};

// console.log(mergeTwoSortedArrayWithExtraSpaceAndPointers([1, 2], [3, 4]));
// console.log(mergeTwoSortedArrayWithExtraSpaceAndPointers([1, 3], [2]));
// console.log(mergeTwoSortedArrayWithExtraSpaceAndPointers([1, 2], [3, 4]));
// console.log(mergeTwoSortedArrayWithExtraSpaceAndPointers([], [1]));
// console.log(mergeTwoSortedArrayWithExtraSpaceAndPointers([1], []));
console.log(
  mergeTwoSortedArrayWithExtraSpaceAndPointers(
    [1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
  ),
);

/**
 Do not return anything, modify head in-place instead.
 */

function reverseList(head: LinkListRefType): LinkListRefType {
  let pre = null;
  let curr = head;
  let next = null;

  while (curr) {
    next = curr.next;
    curr.next = pre;
    pre = curr;
    curr = next;
  }

  return pre;
}

function reorderList(head: LinkListRefType | null): void {
  let fast = head;
  let slow = head;
  let prev = null;

  while (fast && fast.next) {
    prev = slow;
    if (slow) {
      slow = slow.next;
    }
    fast = fast.next.next;
  }

  if (fast && fast.next == null) {
    prev = slow;
    if (slow) {
      slow = slow.next;
    }
  }

  if (prev) {
    prev.next = null;
  }
  slow = reverseList(slow);

  let shouldPickFromSlowPtr = true;
  let curr = head;
  let next = null;

  if (head && head.next) {
    next = head.next;
  }

  while (next && slow) {
    if (shouldPickFromSlowPtr) {
      if (curr) {
        curr.next = slow;
      }
      slow = slow.next;

      shouldPickFromSlowPtr = false;
    } else {
      if (curr) {
        curr.next = next;
      }
      next = next.next;
      shouldPickFromSlowPtr = true;
    }
    if (curr) {
      curr = curr.next;
    }
  }

  if (slow && next === null) {
    if (curr) {
      curr.next = slow;
    }
  }
  if (next && slow === null) {
    if (curr) {
      curr.next = next;
    }
  }
}

function oddEvenList(head: LinkListRefType | null): LinkListRefType | null {
  if (head === null || head.next === null) return head;
  let odd = head;
  let even = head.next;
  let head2 = even;

  while (even && even.next) {
    odd.next = even.next;
    odd = even.next;
    even.next = odd.next;
    even = odd.next!;
  }

  odd.next = head2;
  return head;
}
