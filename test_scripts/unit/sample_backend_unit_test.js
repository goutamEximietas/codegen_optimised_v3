/**
 * Sample Unit Test for Backend Component
 * Using Jest framework
 */

const { sum } = require('../../src/backend/utils');

describe('sum function', () => {
  test('adds two numbers correctly', () => {
    expect(sum(1, 2)).toBe(3);
  });

  test('returns 0 when no arguments', () => {
    expect(sum()).toBe(0);
  });
});
