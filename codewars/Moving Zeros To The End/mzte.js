function moveZeros(arr) {
  const nonZeros = [];
  const zeros = [];
  
  for (const item of arr) {
    if (item === 0) {
      zeros.push(item);
    } else {
      nonZeros.push(item);
    }
  }
  
  return nonZeros.concat(zeros);
}