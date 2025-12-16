import { describe, expect, test } from "vitest";
import { add, multiply, subtract } from "./math.helper";

describe("add", () => {
  test("should add two positivies numbers", () => {
    const a = 1;
    const b = 2;

    const result = add(a, b);
    expect(result).toBe(a + b);
  });
});

describe("subtract", () => {
  test("should subtract two positivies numbers", () => {
    const a = 3;
    const b = 5;

    const result = subtract(a, b);
    expect(result).toBe(a - b);
  });
});

describe("multipli", () => {
  test("should multipli two positivies numbers", () => {
    const a = 5;
    const b = 5;

    const result = multiply(a, b);
    expect(result).toBe(5 * 5);
  });
});
