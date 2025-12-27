function digitalRoot(n) {
  if (n < 10) return n;
  
  const sum = n.toString()
              .split('')
              .reduce((acc, digit) => acc + parseInt(digit), 0);
  
  return digitalRoot(sum);
}