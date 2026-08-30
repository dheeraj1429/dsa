// const printNumber = function (numbs: Array<number>, n: number = -1) {
//   if (n < 0) return;
//   console.log(numbs[n]);
//   printNumber(numbs, n - 1);
// };

// printNumber([4, 3, 2, 1], 3);

const factorial = function (n: number, res: number = 1) {
  if (n === 0) return res;
  return factorial(n - 1, res * n);
};

// console.log(factorial(4));

const maxSubarraySum = function (
  n: Array<number>,
  nums: number,
): number | null {
  if (nums > n.length) return null;
  let total: number = 0;
  for (let i = 0; i < nums; i++) {
    total += n[i];
  }
  let left: number = 0;
  let right: number = nums;
  while (right < n.length) {
    let temp = total + n[right] - n[left];
    if (temp > total) total = temp;
    left++;
    right++;
  }
  return total;
};

// console.log(maxSubarraySum([4,2,1,6], 1))

// const arr = [1, 2, 3, 4];
// const loop = function (arr: Array<number>, startIdx: number = 0) {
//   if (startIdx === 0) return console.log(arr[startIdx]);
//   console.log(arr[startIdx]);
//   return loop(arr, startIdx - 1);
// };
// loop(arr, arr.length);

// const search = function (arr: Array<number>, target: number): number {
//   let st = 0;
//   let end = arr.length - 1;
//   while (st <= end) {
//     const mid = st + Math.floor((end - st) / 2);
//     console.log({ st, end, ar: arr[mid], mid });
//     if (arr[mid] === target) return mid;
//     else if (arr[mid] > target) {
//       end = mid - 1;
//     } else if (arr[mid] < target) {
//       st = mid + 1;
//     }
//   }
//   return -1;
// };

// console.log(search([1, 2, 3, 4, 5], 4));

const search = function (
  arr: Array<number>,
  target: number,
  left: number,
  right: number,
): number {
  let mid = Math.floor((left + right) / 2);
  if (arr[mid] === target) return mid;
  else if (arr[mid] > target) return search(arr, target, left, mid - 1);
  else if (arr[mid] < target) return search(arr, target, mid + 1, right);
  return -1;
};

// let arr = [1, 2, 3, 4, 5, 6];
// console.log(search(arr, 4, 0, arr.length - 1));

// function subsets(nums: number[]): number[][] {
//   let sets: number[][] = [[]];
//   for (let elem of nums) {
//     let newSets: number[][] = [];
//     for (let i = 0; i < sets.length; i++) {
//       newSets.push(sets[i].concat([elem]));
//     }
//     sets = sets.concat(newSets);
//   }
//   return sets;
// }

// console.log(subsets([1, 2, 3]));

// const subset = function (
//   arr: number[],
//   res: number[][],
//   n: number,
//   map = {},
// ): number[][] {
//   let temp: number[][] = [];
//   for (let i = 0; i < res.length; i++) {
//     let data = res[i].concat([arr[n]]);
//     let key = `${data}`;
//     if (map[key]) continue;
//     map[key] = data;
//     temp.push(data);
//   }

//   if (n === arr.length - 1) return res.concat(temp);
//   return subset(arr, res.concat(temp), n + 1, map);
// };

// function subsets(nums: number[]): number[][] {
//   return subset(nums.sort(), [[]], 0);
// }

// console.log(subsets([4, 4, 4, 1, 4]));

function kthCharacter(k: number): string {
  return String.fromCharCode(97 + (k - 1).toString(2).split("1").length - 1);
}

// console.log(kthCharacter(2));

// function subset(sets: number[][], idx: number, numbs: number[]): number[][] {
//   if (idx >= numbs.length) return sets;
//   let temp: number[][] = [];
//   for (let j = 0; j < sets.length; j++) {
//     temp.push([...sets[j], numbs[idx]]);
//   }
//   return subset(sets.concat(temp), idx + 1, numbs);
// }
// console.log(subset([[]], 0, [1, 2, 3]));

// function subset(
//   numbs: number[],
//   ans: number[],
//   idx: number,
//   allSubsets: number[][],
// ) {
//   if (idx >= numbs.length) {
//     allSubsets.push([...ans]);
//     return;
//   }

//   ans.push(numbs[idx]);
//   subset(numbs, ans, idx + 1, allSubsets);
//   ans.pop();
//   subset(numbs, ans, idx + 1, allSubsets);
// }
// let sets: number[][] = [];
// subset([1, 2, 3], [], 0, sets);

// function merged(arr: number[], st: number, mid: number, end: number) {
//   let i = st,
//     j = mid + 1;
//   let temp: number[] = [];
//   while (i <= mid && j <= end) {
//     if (arr[i] < arr[j]) {
//       temp.push(arr[i]);
//       i += 1;
//     } else {
//       temp.push(arr[j]);
//       j += 1;
//     }
//   }
//   while (i <= mid) {
//     temp.push(arr[i]);
//     i += 1;
//   }
//   while (j <= end) {
//     temp.push(arr[j]);
//     j += 1;
//   }
//   for (let i = 0; i < temp.length; i++) {
//     arr[st + i] = temp[i];
//   }
// }

// function partition2(nums: number[], st: number, end: number) {
//   if (st < end) {
//     let mid = Math.floor((st + end) / 2);
//     partition2(nums, st, mid);
//     partition2(nums, mid + 1, end);
//     merged(nums, st, mid, end);
//   }
// }

// let ar = [10, 8, 2, 3, 19, 10, 1];
// partition2(ar, 0, ar.length - 1);
// console.log(ar);

/**
 Do not return anything, modify arr in-place instead.
 */
function duplicateZeros(arr: number[]): void {
  let i = 0,
    j = arr.length - 1;
  let count = 0;
  while (i < arr.length) {
    if (arr[i] === 0) {
      while (arr[i] === 0) {
        count += 1;
        i += 1;
      }
      while (count > 0 && j != i && i < arr.length) {
        arr[j] = arr[j - count];
        j -= 1;
      }
      if (i < arr.length) {
        arr[i] = 0;
      }
      i = i + count;
      j = arr.length - 1;
    } else {
      count = 0;
      i += 1;
    }
  }
  if (count > 0 && i > j) {
    arr[j] = 0;
  }
}

// duplicateZeros([1,0,0,3,0,4,5,0])
// duplicateZeros([1,0,2,3,0,4,5,0])
// duplicateZeros([1,2,3])
// duplicateZeros([0, 0, 0, 0, 0, 0, 0]);

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

class LinkedList {
  head: ListNode | null;
  constructor(head: ListNode | null) {
    this.head = head;
  }
}

// const l5 = new ListNode(5)
// const l4 = new ListNode(4, l5)
// const l3 = new ListNode(3, l4)
// const l2 = new ListNode(2, l3)
// const head = new ListNode(1, l2)
// const head = new ListNode(3, new ListNode(5))
const head = new ListNode(1, new ListNode(2, new ListNode(3)));

function reverseBetween(
  head: ListNode | null,
  left: number,
  right: number,
): ListNode | null {
  if (!head || head.next === null || left === right) return head;
  let couter: number = 1;
  let nodeBeforeLeft: ListNode | null = null;
  let leftNode: ListNode | null = null;
  let prev: ListNode | null = null;
  let current: ListNode | null = head;
  let next: ListNode | null = null;

  while (current && couter <= right) {
    next = current.next;
    if (couter + 1 === left) {
      nodeBeforeLeft = current;
      leftNode = current.next;
      if (nodeBeforeLeft) {
        nodeBeforeLeft.next = null;
      }
    }
    if (couter >= left && couter <= right) {
      current.next = prev;
      prev = current;
    }
    current = next;
    if (next) {
      next = next.next;
    }
    couter += 1;
  }
  if (current === null && next === null && !nodeBeforeLeft) return prev;
  if (left === 1 && !nodeBeforeLeft) {
    head.next = current;
    return prev;
  }
  if (nodeBeforeLeft) nodeBeforeLeft.next = prev;
  if (leftNode) leftNode.next = current;
  return head;
}

// console.log(reverseBetween(head, 2, 4))
// console.log(reverseBetween(head, 1, 2))
// console.log(reverseBetween(head, 1, 1))
// console.log(reverseBetween(head, 1, 2))
console.log(reverseBetween(head, 2, 3)); // fail

function minimumDeletions(nums: number[]): number {
  if (nums.length === 0) return 0;
  if (nums.length === 1) return 1;
  let max: number = 0;
  let min: number = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[max] < nums[i]) {
      max = i;
    }
    if (nums[min] > nums[i]) {
      min = i;
    }
  }
  let minSteps: number[] = [];
  let maxSteps: number[] = [];
  minSteps.push(min + 1);
  minSteps.push(nums.length - min);
  maxSteps.push(max + 1);
  maxSteps.push(nums.length - max);
  let minStForMin = Math.min(...minSteps);
  let minStForMax = Math.min(...maxSteps);
  let minStForMinIdx,
    minStForMaxIdx = 0;
  minStForMinIdx = minSteps.findIndex((item) => item === minStForMin);
  minStForMaxIdx = maxSteps.findIndex((item) => item === minStForMax);
  if (minStForMinIdx === minStForMaxIdx)
    return Math.max(minStForMin, minStForMax);
  let maxStForMin = Math.max(...minSteps);
  let maxStForMax = Math.max(...maxSteps);
  let finalMinSteps = minStForMax + minStForMin;
  let lessSteps = Math.min(finalMinSteps, maxStForMin, maxStForMax);
  return lessSteps;
}
