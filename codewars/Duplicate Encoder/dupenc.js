function duplicateEncode(word) {
    const lowerWord = word.toLowerCase();

    const charCounts = {};

    for (const char of lowerWord) {
        charCounts[char] = (charCounts[char] || 0) + 1;
    }

    let result = '';

    for (const char of lowerWord) {
        const count = charCounts[char];

        if (count === 1) {
            result += '(';
        } else {
            result += ')';
        }
    }

    return result;
}

console.log(`"din"       -> "${duplicateEncode("din")}"`);       
console.log(`"recede"    -> "${duplicateEncode("recede")}"`);    
console.log(`"Success"   -> "${duplicateEncode("Success")}"`);   
console.log(`"(( @"      -> "${duplicateEncode("(( @")}"`);      
console.log(`"CodeWarrior" -> "${duplicateEncode("CodeWarrior")}"`); 
