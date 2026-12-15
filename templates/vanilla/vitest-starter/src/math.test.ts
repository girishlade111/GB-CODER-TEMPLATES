import { describe, expect, it } from 'vitest';
import { clamp, sum } from './math';

describe('math utilities', () => {
  it('adds two numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('clamps out-of-range values', () => {
    expect(clamp(12, 0, 10)).toBe(10);
    expect(clamp(-4, 0, 10)).toBe(0);
  });
});
