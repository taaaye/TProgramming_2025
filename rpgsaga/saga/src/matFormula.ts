export function calculateY(a: number, b: number, x: number): number {
  const numerator = Math.pow(a, x) - Math.pow(b, x);
  const denominator = Math.log10(a / b);
  const cubeRoot = Math.cbrt(a * b);
  const result = (numerator / denominator) * cubeRoot;
  if (isNaN(result) || !Number.isFinite(result)) {
    throw new Error('Ошибка вычисления: результат не является числом');
  }
  return result;
}

export function taskA(a: number, b: number, xn: number, xk: number, dx: number): number[] {
  const results: number[] = [];
  for (let x = xn; x <= xk + dx / 2; x += dx) {
    const val = Number(x.toFixed(2));
    results.push(calculateY(a, b, val));
  }
  return results;
}

export function taskB(a: number, b: number, xValues: number[]): number[] {
  return xValues.map(x => calculateY(a, b, x));
}

const A = 0.4;
const B = 0.8;

console.log('--- Результаты задачи А ---');
taskA(A, B, 3.2, 6.2, 0.6).forEach((y, i) => {
  const x = (3.2 + i * 0.6).toFixed(1);
  console.log(`x: ${x}, y: ${y.toFixed(4)}`);
});

console.log('--- Результаты задачи B ---');
const xB = [4.48, 3.56, 2.78, 5.28, 3.21];
taskB(A, B, xB).forEach((y, i) => {
  console.log(`x: ${xB[i]}, y: ${y.toFixed(4)}`);
});
