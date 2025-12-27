function addNumbers(a: number, b: number): number {
  return a + b;
}

// Example usage of the addNumbers function
console.log('Hello world');

// Adding two integers
const result1 = addNumbers(5, 3);
console.log(`5 + 3 = ${result1}`);

// Adding two floating-point numbers
const result2 = addNumbers(2.5, 3.7);
console.log(`2.5 + 3.7 = ${result2}`);

// Adding an integer and a floating-point number
const result3 = addNumbers(10, 4.2);
console.log(`10 + 4.2 = ${result3}`);

// Export the function for use in other modules
export { addNumbers };
