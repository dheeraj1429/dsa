/**
 * Problem 1 — Rotate Image (Matrix)
 * 
 * You are given an $n \times n$ 2D matrix representing an image. Rotate the image by 90 degrees clockwise.  
 * You must rotate the image in-place, which means you have to modify the input 2D matrix directly. 
 * Do not allocate another 2D matrix to do the rotation.
 * 
 * Example Input:
 * const matrix = [ [1, 2, 3], [4, 5, 6], [7, 8, 9] ];

  * Expected Output (Modified Matrix):
  * [ [7, 4, 1], [8, 5, 2], [9, 6, 3] ]
 */

const rotateImage = function (matrix: number[][]) {
  for (let i = 0; i < matrix.length; i++) {
    for (let j = i; j < matrix[i].length; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
    let start = 0;
    let end = matrix[i].length - 1;
    while (start < end) {
      [matrix[i][start], matrix[i][end]] = [matrix[i][end], matrix[i][start]];
      start++;
      end--;
    }
  }
};
let mat = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
// rotateImage(matrix);
// console.log(matrix);
// console.log([
//   [7, 4, 1],
//   [8, 5, 2],
//   [9, 6, 3],
// ]);

/**
 * Problem 2 — Spiral Matrix
 *
 * The ChallengeGiven
 * an $m \times n$ matrix (it could be square, or it could be a rectangle), return all elements of the matrix in spiral order
 * starting from the top-left corner and moving clockwise.
 *
 * const matrix = [ [1, 2, 3],
 *                  [4, 5, 6],
 *                  [7, 8, 9] ];
 * Expected Output: [1, 2, 3, 6, 9, 8, 7, 4, 5]
 *
 */

const spiralMatrix = function (matrix: number[][]) {
  let n = matrix[0].length;
  let m = matrix.length;

  let sCol = 0;
  let sRow = 0;
  let eCol = n - 1;
  let eRow = m - 1;
  let res: number[] = [];

  while (sCol <= eCol && sRow <= eRow) {
    // Top;
    for (let i = sCol; i <= eCol; i++) {
      res.push(matrix[sCol][i]);
    }

    // Right;
    for (let i = sCol + 1; i <= eRow; i++) {
      res.push(matrix[i][eCol]);
    }

    // Bottom
    for (let i = eCol - 1; i >= sCol; i--) {
      if (sCol === eRow) {
        break;
      }
      res.push(matrix[eRow][i]);
    }

    // Left
    for (let i = eRow - 1; i > sRow; i--) {
      if (sCol === eCol) {
        break;
      }
      res.push(matrix[i][sRow]);
    }

    sCol++;
    eCol--;
    sRow++;
    eRow--;
  }

  return res;
};

// spiralMatrix([
//   [1, 2, 3, 4],
//   [5, 6, 7, 8],
//   [9, 10, 11, 12],
//   // [13, 14, 15, 16],
// ]);

// spiralMatrix([[7], [9], [6]]);

// spiralMatrix([
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
// ]);

/**
 * n -> col = 3
 * m -> row = 3
 *      [0][0]   [0][n-1]
 * [n-3][0] [1,  2,  3] [0][m-1]
 * [n-2][0] [4,  5,  6] [1][m-1]
 * [n-1][0] [7,  8,  9] [2][m-1]
 *      [m-1][m-2] [2][0]    [m-1][m-1-1] [2][1]    [m-1][m-1] [2][2]
 */

/**
 * Search a 2D Matrix II
 * 
 * Write an efficient algorithm that searches for a target value in an $m \times n$ integer matrix. 
 * This matrix has the following special properties:
 * Integers in each row are sorted in ascending from left to right.
 * Integers in each column are sorted in ascending from top to bottom.
 * Example Input:
 * const matrix = [
  [1,   4,  7, 11, 15],
  [2,   5,  8, 12, 19],
  [3,   6,  9, 16, 22],
  [10, 13, 14, 17, 24],
  [18, 21, 23, 26, 30]
];
const target = 5;

  * Expected Output: true (Since 5 exists in the matrix. If searching for 20, it should return false).
 */

const searchIn2DMatrix = function (
  matrix: number[][],
  target: number,
): boolean {
  let n = matrix[0].length;
  let m = matrix.length;
  // for (let i = 0; i < m * n; i++) {
  //   let c = Math.floor(i / n);
  //   let r = i % m;
  //   if (matrix[c][r] === target) {
  //     return true;
  //   }
  // }

  let r = 0,
    c = 0;

  while (r < m && c >= 0) {
    if (matrix[r][c] === target) return true;
    else if (matrix[r][c] > target) {
      c--;
      r++;
    } else if (
      c === n - 1 ||
      (matrix[r][0] < target && matrix[r][n - 1] < target)
    ) {
      c = 0;
      r++;
    } else {
      c++;
    }
  }

  return false;
};

// console.log(
//   searchIn2DMatrix(
//     [
//       [1, 3, 5, 7],
//       [10, 11, 16, 20],
//       [23, 30, 34, 60],
//     ],
//     30,
//   ),
// );

/**
 * Problem 4 (Alternative) — Set Matrix Zeroes
 *
 * Given an $m \times n$ integer matrix, if an element is 0, set its entire row and column to 0's. You must do it in-place.
 *
 * const matrix = [
 * [1, 1, 1],
 * [1, 0, 1],
 * [1, 1, 1]
 * ];
 *
 * Expected Output:
 * [
 * [1, 0, 1],
 * [0, 0, 0],
 * [1, 0, 1]
 * ]
 */

const setMatrixZeroes = function (matrix: number[][]) {
  let zeroRow = new Array(matrix.length).fill(false);
  let zeroCol = new Array(matrix[0].length).fill(false);

  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] === 0) {
        zeroRow[i] = true;
        zeroCol[j] = true;
      }
    }
  }

  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (zeroRow[i] || zeroCol[j]) {
        matrix[i][j] = 0;
      }
    }
  }
};

// const m = [
//   [1, 1, 1],
//   [1, 0, 1],
//   [1, 1, 1],
// ];
// setMatrixZeroes(m);
// console.log(m);

/**
 * Diagonal Traverse
 *
 * Given an $m \times n$ matrix mat, return an array of all the elements of the array in a diagonal order as shown below.
 * The direction of the diagonals alternates between moving up-right and moving down-left.
 *
 * const mat = [
 * [1, 2, 3],
 * [4, 5, 6],
 * [7, 8, 9]
 * ];
 *
 * Expected Output: [1, 2, 4, 7, 5, 3, 6, 8, 9]
 */

const diagonalTraverse = function (mat: number[][]) {
  let m = mat.length;
  let n = mat[0].length;
  let res = [];
  let isUp = true;
  let r = 0,
    c = 0;

  while (res.length < m * n) {
    if (isUp) {
      while (r >= 0 && c < n) {
        res.push(mat[r][c]);

        r--;
        c++;
      }

      if (r < 0 && c < n) {
        r += 1;
      } else if (c > n - 1) {
        r += 2;
        c--;
      }
      isUp = false;
    } else {
      while (r < m && c >= 0) {
        res.push(mat[r][c]);

        r++;
        c--;
      }

      if (c < 0 && r < m) {
        c += 1;
      } else if (r > m - 1) {
        c += 2;
        r--;
      }

      isUp = true;
    }
  }

  return res;
};
// console.log(
//   diagonalTraverse([
//     [2, 5],
//     [8, 4],
//     [0, -1],
//   ]),
// );

// console.log(
//   diagonalTraverse([
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9],
//   ]),
// );

/**
 * Problem 1 — Valid Palindrome
 *
 * A phrase is a palindrome if, after converting all uppercase letters into lowercase
 * letters and removing all non-alphanumeric characters,
 * it reads the same forward and backward. Alphanumeric characters include letters and
 * numbers.
 *
 * Given a string s, return true if it is a palindrome, or false otherwise.
 * Example 1:
 * Input: s = "A man, a plan, a canal: Panama"
 * Expected Output: true
 * Explanation: After cleaning up the string,
 * it becomes "amanaplanacanalpanama", which reads the same forward and backward.
 *
 * Example 2:
 * Input: s = "race a car"
 * Expected Output: false
 * Explanation: After cleaning up, it becomes "raceacar", which is not a palindrome.
 */

function isLatter(char: string): boolean {
  return /^[a-z]$/i.test(char);
}

const updatedPosition = function (
  str: string,
  ptr: number,
  operation: "+" | "-",
): number {
  if (ptr < 0 || ptr >= str.length) return ptr;

  if (!isLatter(str[ptr])) {
    if (operation === "+") {
      ptr++;
    } else {
      ptr--;
    }
    return updatedPosition(str, ptr, operation);
  }

  return ptr;
};

const validPalindrome = function (str: string) {
  let startPtr = 0;
  let endPrt = str.length - 1;
  let isValidPalindrome = true;
  let lowerCaseStr = str.toLowerCase();

  while (isValidPalindrome && startPtr < endPrt) {
    startPtr = updatedPosition(lowerCaseStr, startPtr, "+");
    endPrt = updatedPosition(lowerCaseStr, endPrt, "-");
    if (lowerCaseStr[startPtr] !== lowerCaseStr[endPrt]) {
      isValidPalindrome = false;
    } else {
      startPtr++;
      endPrt--;
    }
  }

  return isValidPalindrome;
};

// console.log(validPalindrome("race a car"));

/**
 * Longest Substring Without Repeating Characters
 *
 * Given a string s, find the length of the longest substring without repeating characters
 * Example 1:
 * Input: s = "abcabcbb"
 * Expected Output: 3
 * Explanation: The answer is "abc", with the length of 3.
 *
 * Example 2:
 * Input: s = "bbbbb"
 * Expected Output: 1
 * Explanation: The answer is "b", with the length of 1.
 *
 * Example 3:
 * Input: s = "pwwkew"
 * Expected Output: 3
 * Explanation: The answer is "wke", with the length of 3.
 *
 * (Note that the answer must be a substring, "pwke" is a subsequence and not continuous).
 */

const longestSubstring = function (s: string) {
  let leftPtr: number = 0;
  let rightPtr: number = 1;
  let currentSubString: string = s.slice(leftPtr, rightPtr);
  let maxSubStringLength = currentSubString.length;

  while (leftPtr < rightPtr && rightPtr < s.length) {
    if (!currentSubString.includes(s[rightPtr])) {
      currentSubString = s.slice(leftPtr, rightPtr + 1);
      rightPtr++;
    } else {
      leftPtr++;
      rightPtr = leftPtr + 1;
      currentSubString = s.slice(leftPtr, rightPtr);
    }
    maxSubStringLength = Math.max(currentSubString.length, maxSubStringLength);
  }
  return maxSubStringLength;
};

// console.log(longestSubstring("dvdf"));

/**
 * Problem 3 — Valid Anagram
 *
 * Given two strings s and t, return true if t is an anagram of s, and false otherwise.
 * An anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.
 *
 * Example 1:
 * Input: s = "anagram", t = "nagaram"
 * Expected Output: true
 *
 * Example 2:
 * Input: s = "rat", t = "car"
 * Expected Output: false
 */

const validAnagram = function (s: string, t: string): boolean {
  if (s.length !== t.length) return false;

  const map = new Map<string, number>();

  for (let i = 0; i < s.length; i++) {
    map.set(s[i], (map.get(s[i]) || 0) + 1);
  }

  for (let i = 0; i < t.length; i++) {
    let count = map.get(t[i]);

    if (!count) {
      return false;
    }

    map.set(t[i], count - 1);
  }

  return true;
};

// console.log(validAnagram("anagram", "nagaram"));

/**
 * Problem 4 — Find All Anagrams in a String
 *
 * Given two strings s and p, return an array of all the start indices of p's anagrams in s. You may return the answer in any order.
 *
 * Example 1:
 * Input: s = "cbaebabacd", p = "abc"
 * Expected Output: [0, 6]
 * Explanation: * The substring with start index 0 is "cba", which is an anagram of "abc".
 * The substring with start index 6 is "bac", which is an anagram of "abc".
 *
 * Example 2:
 * Input: s = "abab", p = "ab"
 * Expected Output: [0, 1, 2]
 * Explanation:
 * The substring with start index 0 is "ab", anagram of "ab".
 * The substring with start index 1 is "ba", anagram of "ab".
 * The substring with start index 2 is "ab", anagram of "ab".
 */

const anagramInAString = function (s: string, p: string): Array<number> {
  const res: Array<number> = [];

  let sMap = new Map<string, number>();
  let pMap = new Map<string, number>();

  for (let i = 0; i < p.length; i++) {
    pMap.set(p[i], (pMap.get(p[i]) || 0) + 1);
    sMap.set(s[i], (sMap.get(s[i]) || 0) + 1);
  }

  const matchesTarget = (): boolean => {
    for (let [char, count] of pMap) {
      if (sMap.get(char) !== count) return false;
    }
    return true;
  };

  if (matchesTarget()) res.push(0);

  for (let i = p.length; i < s.length; i++) {
    sMap.set(s[i], (sMap.get(s[i]) || 0) + 1);
    let lastChar = s[i - p.length];
    if (sMap.get(lastChar) === 1) {
      sMap.delete(lastChar);
    } else {
      sMap.set(lastChar, sMap.get(lastChar)! - 1);
    }

    if (matchesTarget()) res.push(i - p.length + 1);
  }

  return res;
};

// console.log(anagramInAString("cbaebabacd", "abc"));
// console.log(anagramInAString("abab", "ab"));
// console.log(anagramInAString("baa", "aa"));
