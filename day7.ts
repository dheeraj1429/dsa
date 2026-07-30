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
