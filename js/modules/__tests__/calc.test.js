import { calculateCalories } from '../calc';

describe('calculateCalories', () => {
  test('should return "____" if any input is missing', () => {
    expect(calculateCalories(null, 170, 70, 30, 1.375)).toBe('____');
    expect(calculateCalories('female', null, 70, 30, 1.375)).toBe('____');
    // Add more test cases for other missing inputs
  });

  test('should correctly calculate calories for a female', () => {
    // Example values from common BMR calculators for a 30-year-old female, 170cm, 70kg, sedentary (ratio 1.375)
    // BMR = 447.6 + (9.2 * W) + (3.1 * H) - (4.3 * A)
    // TDEE = BMR * Ratio
    const expected = Math.round((447.6 + (9.2 * 70) + (3.1 * 170) - (4.3 * 30)) * 1.375);
    expect(calculateCalories('female', 170, 70, 30, 1.375)).toBe(expected);
  });

  test('should correctly calculate calories for a male', () => {
    // Example values from common BMR calculators for a 30-year-old male, 180cm, 80kg, sedentary (ratio 1.375)
    // BMR = 88.36 + (13.4 * W) + (4.8 * H) - (5.7 * A)
    // TDEE = BMR * Ratio
    const expected = Math.round((88.36 + (13.4 * 80) + (4.8 * 180) - (5.7 * 30)) * 1.375);
    expect(calculateCalories('male', 180, 80, 30, 1.375)).toBe(expected);
  });

  test('should return different results for different ratios', () => {
    const femaleSedentary = calculateCalories('female', 170, 70, 30, 1.375);
    const femaleLightActive = calculateCalories('female', 170, 70, 30, 1.55);
    expect(femaleSedentary).not.toBe(femaleLightActive);
  });
});
