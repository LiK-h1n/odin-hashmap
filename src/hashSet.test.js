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
