// Bubble sort
const bubbleSort = function (numbs: Array<number>) {
  for (let i = 0; i < numbs.length; i++) {
    // for (let j = 0; j < numbs.length - 1; j++) {
    //   if (numbs[j] > numbs[j + 1]) {
    //     [numbs[j], numbs[j + 1]] = [numbs[j + 1], numbs[j]];
    //   }
    // }
    // let j = 0;
    // while (j < numbs.length - 1) {
    //   if (numbs[j] > numbs[j + 1]) {
    //     [numbs[j], numbs[j + 1]] = [numbs[j + 1], numbs[j]];
    //   }
    //   j++;
    // }
  }
};

// Selection sort
const selectionSort = function (numbs: Array<number>) {
  for (let i = 0; i < numbs.length; i++) {
    for (let j = i; j < numbs.length - 1; j++) {
      if (numbs[j] > numbs[j + 1]) {
        [numbs[j], numbs[j + 1]] = [numbs[j + 1], numbs[j]];
      }
    }
  }
};

// let array = [4, 1, 5, 2, 3];
// bubbleSort(array);
// console.log(array);

// selectionSort(array);
// console.log(array);

const partition = function (numbs: Array<number>, start: number, end: number) {
  let index = start - 1;
  let pvt = numbs[end];
  for (let i = start; i < end; i++) {
    if (pvt >= numbs[i]) {
      index++;
      [numbs[i], numbs[index]] = [numbs[index], numbs[i]];
    }
  }
  index++;
  [numbs[index], numbs[end]] = [numbs[end], numbs[index]];
  return index;
};

const quickSort = function (numbs: Array<number>, start: number, end: number) {
  if (start < end) {
    let pvt = partition(numbs, start, end);
    quickSort(numbs, start, pvt - 1);
    quickSort(numbs, pvt + 1, end);
  }
};

let array = [5, 2, 6, 4, 1, 3];
quickSort(array, 0, array.length - 1);
console.log(array);
