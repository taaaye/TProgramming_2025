import { calculateY, taskA, taskB } from '../src/matFormula';

describe('Математические функции (Формула y)', () => {
  const a = 0.4;
  const b = 0.8;

  describe('Функция calculateY', () => {
    it('должна возвращать число при корректных входных данных', () => {
      const result = calculateY(a, b, 3.2);
      expect(typeof result).toBe('number');
    });

    it('должна точно вычислять значение для x = 3.2', () => {
      expect(calculateY(a, b, 3.2)).toBeCloseTo(0.9915, 4);
    });

    it('должна точно вычислять значение для x = 5.0', () => {
      expect(calculateY(a, b, 5.0)).toBeCloseTo(0.7213, 4);
    });
  });

  describe('Задача A (Цикл)', () => {
    it('должна возвращать массив правильной длины (от 3.2 до 6.2 с шагом 0.6 это 6 значений)', () => {
      const result = taskA(a, b, 3.2, 6.2, 0.6);
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(6);
    });

    it('первое значение в массиве должно соответствовать x = 3.2', () => {
      const result = taskA(a, b, 3.2, 6.2, 0.6);
      expect(result[0]).toBeCloseTo(0.9915, 4);
    });
  });

  describe('Задача B (Произвольные x)', () => {
    it('должна обрабатывать массив из 5 элементов и возвращать 5 результатов', () => {
      const inputX = [4.48, 3.56, 2.78, 5.28, 3.21];
      const result = taskB(a, b, inputX);
      expect(result.length).toBe(5);
    });

    it('должна корректно вычислять конкретное значение (например, для x = 4.48)', () => {
      const inputX = [4.48];
      const result = taskB(a, b, inputX);
      expect(result[0]).toBeCloseTo(0.7987, 4);
    });
  });
});
