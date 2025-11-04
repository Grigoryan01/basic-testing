import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },
  { a: 10, b: 5, action: Action.Subtract, expected: 5 },
  { a: 7, b: 3, action: Action.Subtract, expected: 4 },
  { a: 15, b: 2, action: Action.Subtract, expected: 13 },
  { a: 3, b: 4, action: Action.Multiply, expected: 12 },
  { a: 5, b: 6, action: Action.Multiply, expected: 30 },
  { a: 7, b: 8, action: Action.Multiply, expected: 56 },
  { a: 20, b: 4, action: Action.Divide, expected: 5 },
  { a: 15, b: 3, action: Action.Divide, expected: 5 },
  { a: 100, b: 10, action: Action.Divide, expected: 10 },
  { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },
  { a: 3, b: 2, action: Action.Exponentiate, expected: 9 },
  { a: 5, b: 3, action: Action.Exponentiate, expected: 125 },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'should calculate $a $action $b = $expected',
    ({ a, b, action, expected }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBe(expected);
    },
  );
});
