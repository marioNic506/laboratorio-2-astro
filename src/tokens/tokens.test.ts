import { describe, it, expect } from 'vitest';
import { colorTokens } from './tokens';

describe('colorTokens', () => {
  it('define el color primary', () => {
    expect(colorTokens.primary).toBe('#1976d2');
  });

  it('define el color secondary', () => {
    expect(colorTokens.secondary).toBe('#9c27b0');
  });

  it('define el color accent', () => {
    expect(colorTokens.accent).toBe('#ff9800');
  });

  it('define el color error', () => {
    expect(colorTokens.error).toBe('#d32f2f');
  });

  it('define el color warning', () => {
    expect(colorTokens.warning).toBe('#ed6c02');
  });

  it('define el color success', () => {
    expect(colorTokens.success).toBe('#2e7d32');
  });
});
