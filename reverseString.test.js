const reverseString = require("../src/reverseString");

describe("reverseString (Recursion)", () => {

  // ✅ Normal cases
  test("reverses a simple word", () => {
    expect(reverseString("hello")).toBe("olleh");
  });

  test("reverses a sentence", () => {
    expect(reverseString("hello world")).toBe("dlrow olleh");
  });

  test("reverses mixed characters", () => {
    expect(reverseString("abc123")).toBe("321cba");
  });

  // ⚠️ Edge cases
  test("empty string", () => {
    expect(reverseString("")).toBe("");
  });

  test("single character", () => {
    expect(reverseString("a")).toBe("a");
  });

  test("palindrome", () => {
    expect(reverseString("racecar")).toBe("racecar");
  });

  test("spaces only", () => {
    expect(reverseString("   ")).toBe("   ");
  });

});
