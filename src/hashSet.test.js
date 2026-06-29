import { createHashSet } from "./hashSet";

describe("HashSet - Basic Operations", () => {
  let set;
  beforeEach(() => {
    set = createHashSet();
  });

  test("add() should store a key and has() should find it", () => {
    set.add("apple");
    expect(set.has("apple")).toBe(true);
    expect(set.has("banana")).toBe(false);
  });

  test("add() should not create duplicates", () => {
    set.add("apple");
    set.add("apple");
    expect(set.length()).toBe(1);
  });

  test("length() returns the correct number of keys", () => {
    set.add("a");
    set.add("b");
    set.add("c");
    expect(set.length()).toBe(3);
  });
});

describe("HashSet - Removal & Maintenance", () => {
  let set;
  beforeEach(() => {
    set = createHashSet();
    set.add("apple");
    set.add("banana");
  });

  test("remove() should return true and delete the key", () => {
    expect(set.remove("apple")).toBe(true);
    expect(set.has("apple")).toBe(false);
    expect(set.length()).toBe(1);
  });

  test("remove() should return false if key doesn't exist", () => {
    expect(set.remove("cherry")).toBe(false);
  });

  test("clear() should wipe the set", () => {
    set.clear();
    expect(set.length()).toBe(0);
    expect(set.has("banana")).toBe(false);
  });
});

describe("HashSet - Bulk Access", () => {
  test("keys() returns an array of all stored keys", () => {
    const set = createHashSet();
    set.add("k1");
    set.add("k2");

    const keys = set.keys().sort();
    expect(keys).toEqual(["k1", "k2"]);
  });
});
