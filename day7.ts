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

console.log(kthCharacter(2));
