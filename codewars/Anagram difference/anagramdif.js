function anagramDifference(w1, w2) {
    const freq1 = {};
    const freq2 = {};
    function countFrequency(word, freqMap) {
        for (const char of word) {
            freqMap[char] = (freqMap[char] || 0) + 1;
        }
    }

    countFrequency(w1, freq1);
    countFrequency(w2, freq2);

    let commonLength = 0;

    for (const char in freq1) {
        if (freq2[char]) {
            commonLength += Math.min(freq1[char], freq2[char]);
        }
    }


    const totalLength = w1.length + w2.length;
    const removals = totalLength - (2 * commonLength);

    return removals;
}

console.log(`"codewars", "hackerrank": ${anagramDifference("codewars", "hackerrank")}`); // Ожидается: 10

console.log(`"abc", "cde": ${anagramDifference("abc", "cde")}`); 

console.log(`"aabbc", "abc": ${anagramDifference("aabbc", "abc")}`); 
