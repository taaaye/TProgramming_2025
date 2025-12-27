function mergeArrays(arr1, arr2) {
  const result = [];
  const maxLength = Math.max(arr1.length, arr2.length);

  for (let i = 0; i < maxLength; i++) {
    if (i < arr1.length) {
      result.push(arr1[i]);
    }
    
    if (i < arr2.length) {
      result.push(arr2[i]);
    }
  }

  return result;
}


const letters1 = ['a', 'b', 'c', 'd', 'e'];
const numbers1 = [1, 2, 3, 4, 5];
const combined1 = combineArrays(letters1, numbers1);
console.log(combined1); 

const numbers2 = [1, 2, 3];
const letters2 = ['a', 'b', 'c', 'd', 'e', 'f'];
const combined2 = combineArrays(numbers2, letters2);
console.log(combined2);

const letters3 = ['a', 'b', 'c'];
const numbers3 = [1, 2, 3, 4, 5];
const combined3 = combineArrays(letters3, numbers3);
console.log(combined3);
