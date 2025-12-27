function deepCount(a) {
  let count = a.length;
  for (const element of a) {
    if (Array.isArray(element)) {
      count += deepCount(element);
    }
  }
  return count;
}