function sumPairs(ints, s) {
  const seen = new Set();
  for (const x of ints) {
    if (seen.has(s - x)) {
      return [s - x, x];
    }
    seen.add(x);
  }
}