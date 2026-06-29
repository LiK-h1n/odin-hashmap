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

describe("HashSet - Growth", () => {
  test("should handle resizing correctly", () => {
    const set = createHashSet();
    const items = [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
    ];
    items.forEach((item) => set.add(item));

    expect(set.length()).toBe(12);

    set.add("13");

    expect(set.length()).toBe(13);
    expect(set.has("1")).toBe(true);
    expect(set.has("13")).toBe(true);
  });
});

describe("HashSet - Post-Expansion Integrity", () => {
  let set;
  const initialItems = [
    "apple",
    "banana",
    "carrot",
    "dog",
    "elephant",
    "frog",
    "grape",
    "hat",
    "ice cream",
    "jacket",
    "kite",
    "lion",
  ];

  beforeEach(() => {
    set = createHashSet();
    initialItems.forEach((item) => set.add(item));
    // Current load: 12/16 (0.75). The next add triggers expansion.
    set.add("moon");
  });

  test("should retrieve all original items and the new item correctly", () => {
    expect(set.has("apple")).toBe(true);
    expect(set.has("lion")).toBe(true);
    expect(set.has("moon")).toBe(true);
    expect(set.has("ghost")).toBe(false);
    expect(set.length()).toBe(13);
  });

  test("should not add duplicates after expansion", () => {
    set.add("apple");
    set.add("moon");

    expect(set.length()).toBe(13); // Length should remain unchanged
  });

  test("should correctly remove items after expansion", () => {
    expect(set.remove("apple")).toBe(true);
    expect(set.has("apple")).toBe(false);
    expect(set.length()).toBe(12);
  });

  test("keys() should remain accurate and contain all items", () => {
    const keys = set.keys();
    expect(keys.length).toBe(13);
    expect(keys).toContain("apple");
    expect(keys).toContain("lion");
    expect(keys).toContain("moon");
  });

  test("clear() should work correctly on the expanded capacity", () => {
    set.clear();
    expect(set.length()).toBe(0);
    expect(set.has("moon")).toBe(false);
    expect(set.keys()).toEqual([]);
  });
});
