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

describe("HashMap - CRUD Operations", () => {
  let map;
  beforeEach(() => {
    map = createHashMap();
  });

  test("set and get values correctly", () => {
    map.set("name", "Likhin");
    expect(map.get("name")).toBe("Likhin");
  });

  test("set overwrites existing values for the same key", () => {
    map.set("color", "red");
    map.set("color", "blue");
    expect(map.get("color")).toBe("blue");
    expect(map.length()).toBe(1);
  });

  test("get returns null if key is not found", () => {
    expect(map.get("ghost")).toBeNull();
  });

  test("has returns true/false correctly", () => {
    map.set("active", "true");
    expect(map.has("active")).toBe(true);
    expect(map.has("inactive")).toBe(false);
  });
});
