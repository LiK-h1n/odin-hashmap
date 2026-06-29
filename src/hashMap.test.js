import { createHashMap } from "./hashMap.js";

describe("HashMap - Hashing & Safety", () => {
  test("hash function returns consistent results", () => {
    const map = createHashMap();
    const hash1 = map.hash("apple");
    const hash2 = map.hash("apple");
    expect(hash1).toBe(hash2);
  });

  test("hash function handles long keys without overflow (manual check)", () => {
    const map = createHashMap();
    const longKey = "this-is-a-very-long-key-to-test-integer-overflow-logic";
    expect(() => map.hash(longKey)).not.toThrow();
  });
});
