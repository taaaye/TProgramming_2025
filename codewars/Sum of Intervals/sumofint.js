function sumIntervals(intervals) {
  if (intervals.length === 0) return 0;
  
  const sorted = intervals.slice().sort((a, b) => a[0] - b[0]);
  const merged = [];
  let current = sorted[0];
  
  for (let i = 1; i < sorted.length; i++) {
    const next = sorted[i];
    
    if (current[1] >= next[0]) {
      current[1] = Math.max(current[1], next[1]);
    } else {
      merged.push(current);
      current = next;
    }
  }
  merged.push(current);
  
  return merged.reduce((sum, interval) => sum + (interval[1] - interval[0]), 0);
}