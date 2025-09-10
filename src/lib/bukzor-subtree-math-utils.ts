/**
 * Basic math utilities for the subtree experiment
 */

export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a / b;
}

export function power(base: number, exponent: number): number {
  return Math.pow(base, exponent);
}

export function sqrt(value: number): number {
  if (value < 0) {
    throw new Error('Square root of negative number is not allowed');
  }
  return Math.sqrt(value);
}
