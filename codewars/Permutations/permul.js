function permutations(string) {
  if (string.length <= 1) return [string];
  const result = new Set();

  for (let i = 0; i < string.length; i++) {
    const char = string[i];
    const remaining = string.slice(0, i) + string.slice(i + 1);
    for (const p of permutations(remaining)) {
      result.add(char + p);
    }
  }

  return Array.from(result);
}