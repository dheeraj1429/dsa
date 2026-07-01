/**
 * For Day 1, we are focusing on Array Basics & Linear Search. This will help to get comfortable with indexing, looping, and scanning through data.
 *
 * Problem 1 — Find the Maximum Element
 *
 * Problem Statement:
 * Given an array of integers, write a function to find and return the largest number in that array.
 *
 * Example 1:
 * Input: nums = [3, 5, 1, 9, 2]
 * Output: 9
 *
 * Example 2:
 * Input: nums = [-10, -3, -5, -2]
 * Output: -2
 */

export const findMaximumElement = function (array: Array<number>) {
  let maxNumber = array[0];

  for (let index = 1; index < array.length; index++) {
    if (array[index] > maxNumber) {
      maxNumber = array[index];
    }
  }

  return maxNumber;
};

/**
 * Problem 2 — Reverse the Array
 *
 * Given an array (or list) of numbers, reverse the order of its elements in-place. "In-place" means you should modify the original array rather than creating a brand-new one.
 *
 * Example Input: [1, 2, 3, 4, 5]
 * Expected Output: [5, 4, 3, 2, 1]
 */

export const reverseTheArray = function (nums: Array<number>) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    let temp = nums[right];
    nums[right] = nums[left];
    nums[left] = temp;

    left++;
    right--;
  }
};

/**
 * Problem 3 — Find the Subarray with the Maximum Sum (Kadane's Algorithm)
 *
 * Given an array of integers (which can include both positive and negative numbers), find the
 * contiguous subarray that has the largest sum, and return that sum.
 * Example Input: [-2, 1, -3, 4, -1, 2, 1, -5, 4]
 * Expected Output: 6
 * (Explanation: The subarray [4, -1, 2, 1] has the largest sum, which equals 6).
 */

export const getArraySubArrays = function (nums: Array<number>) {
  /**
   * let maxSubArray: Array<number> = [];
  let lastMaxSum = 0;
  for (let start = 0; start < nums.length; start++) {
    for (let end = start; end < nums.length; end++) {
      let count = 0;
      let subArr: Array<number> = [];
      for (let i = start; i <= end; i++) {
        count += nums[i];
        subArr.push(nums[i]);
      }
      if (lastMaxSum < count) {
        lastMaxSum = count;
        maxSubArray = subArr;
      }
    }
  }
  console.log(maxSubArray);
   */
  /**
   * let maxSum = 0;
  for (let start = 0; start < nums.length; start++) {
    let output = "";
    let currentSum = 0;
    for (let end = start; end < nums.length; end++) {
      output += nums[end];
      currentSum += nums[end];
    }
    console.log(output, currentSum);
    if (maxSum < currentSum) {
      maxSum = currentSum;
    }
  }
  console.log(maxSum);
   */
  let currentSum: number = 0;
  let maxSum: number = -Infinity;
  let tempStPointer: number = 0;
  let endPointer: number = 0;
  let startPointer: number = 0;
  for (let index = 0; index < nums.length; index++) {
    currentSum += nums[index];
    if (currentSum >= maxSum) {
      maxSum = currentSum;
      endPointer = index + 1;
      startPointer = tempStPointer;
    }

    if (currentSum < 0) {
      currentSum = 0;
      tempStPointer = index + 1;
    }
  }

  return {
    maxSum,
    subArray: nums.slice(startPointer, endPointer),
  };
};

/**
 * console.log(getArraySubArrays([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
 */

/**
 * Problem 4 — Two Sum
 *
 * Given an array of integers nums and an integer target, return the indices of the two numbers such that they add up to target.
 * You may assume that each input would have exactly one solution, and you cannot use the same element twice. You can
 * return the answer in any order.
 *
 * Example Input: nums = [2, 7, 11, 15], target = 9
 *
 * Expected Output: [0, 1]
 * (Explanation: Because nums[0] + nums[1] === 9, we return [0, 1])
 */

export const towSum = function (numbs: Array<number>, target: number) {
  let map = new Map();
  for (let index = 0; index < numbs.length; index++) {
    let compliment = target - numbs[index];

    if (map.has(numbs[index])) {
      return [map.get(numbs[index]), index];
    }

    map.set(compliment, index);
  }

  return -1;
};

// console.log(towSum([2, 7, 11], 9));
// console.log(towSum([3, 3], 6));
// console.log(towSum([7, 2], 9));
// console.log(towSum([1, 2, 2, 5], 4));
// console.log(towSum([2, 3, 4, 2], 4));

function findMedianSortedArrays(nums1: number[], nums2: number[]) {
  const combineArray = [...nums1, ...nums2].sort((a, b) => a - b);
  if (combineArray.length % 2 === 0) {
    let midLeftIndex = Math.ceil(combineArray.length / 2) - 1;
    return (combineArray[midLeftIndex] + combineArray[midLeftIndex + 1]) / 2;
  }

  return combineArray[Math.floor(combineArray.length / 2)];
}

/**
 * 
 * console.log(findMedianSortedArrays([2, 2, 4, 4], [2, 2, 2, 4, 4]));
console.log(findMedianSortedArrays([1, 3], [2]));
console.log(findMedianSortedArrays([1, 2], [3, 4]));
 */

const groupByIdOrName = function (
  data: Array<{ id: number; name: string; place: string }>,
) {
  let map = new Map();

  for (let currentElem of data) {
    if (map.has(currentElem.id)) {
      map.set(currentElem.id, [
        ...map.get(currentElem.id),
        { name: currentElem.name, place: currentElem.place },
      ]);
    } else {
      map.set(currentElem.id, [
        { name: currentElem.name, place: currentElem.place },
      ]);
    }
  }

  console.log(map);
};

/**
 * groupByIdOrName([
  { id: 1, name: "demo", place: "demo" },
  { id: 1, name: "demo 2", place: "demo 2" },
  { id: 1, name: "demo 3", place: "demo 3" },
  { id: 2, name: "demo 4", place: "demo 4" },
  { id: 3, name: "demo 5", place: "demo 5" },
  { id: 3, name: "demo 6", place: "demo 6" },
]);
 */
