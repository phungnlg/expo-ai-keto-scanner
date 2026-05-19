import { ratingFor } from '../src/keto/rating';

test('green when within remaining', () => {
  expect(ratingFor(3, 10)).toBe('green');
});
test('amber when 1.5x', () => {
  expect(ratingFor(12, 10)).toBe('amber');
});
test('red when over 1.5x', () => {
  expect(ratingFor(20, 10)).toBe('red');
});
