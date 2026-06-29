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

describe("HashMap - Removal & Maintenance", () => {
  let map;
  beforeEach(() => {
    map = createHashMap();
    map.set("a", 1);
    map.set("b", 2);
  });

  test("remove returns true and deletes entry", () => {
    expect(map.remove("a")).toBe(true);
    expect(map.has("a")).toBe(false);
    expect(map.length()).toBe(1);
  });

  test("remove returns false if key doesn't exist", () => {
    expect(map.remove("z")).toBe(false);
  });

  test("clear wipes all entries", () => {
    map.clear();
    expect(map.length()).toBe(0);
    expect(map.has("b")).toBe(false);
  });
});

describe("HashMap - Bulk Access", () => {
  test("keys, values, and entries return correct arrays", () => {
    const map = createHashMap();
    map.set("k1", "v1");
    map.set("k2", "v2");

    expect(map.keys().sort()).toEqual(["k1", "k2"]);
    expect(map.values().sort()).toEqual(["v1", "v2"]);
    expect(map.entries().sort()).toEqual(
      [
        ["k1", "v1"],
        ["k2", "v2"],
      ].sort()
    );
  });
});
