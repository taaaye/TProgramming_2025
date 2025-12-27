function findMissingLetter(array) {
  for (let i = 0; i < array.length - 1; i++) {
    const charCode = array[i].charCodeAt(0);
    if (array[i + 1].charCodeAt(0) !== charCode + 1) {
      return String.fromCharCode(charCode + 1);
    }
  }
}