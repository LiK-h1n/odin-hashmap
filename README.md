# Odin: HashMap (and HashSet)

## Description

A custom implementation of the HashMap and HashSet data structures built with vanilla JavaScript. This project focuses on the fundamental mechanics of computer science data management, including hashing algorithms, collision resolution, and dynamic memory scaling. The implementation utilizes a "Separate Chaining" strategy by integrating a pre-existing Linked List structure to handle hash collisions, ensuring efficient data retrieval.

## Skills Demonstrated

- **Hashing Algorithms:** Implementing a custom hash function using prime number multiplication and modulo arithmetic to distribute string keys across a finite number of buckets.
- **Collision Resolution:** Utilizing the "Separate Chaining" technique by nesting Linked List instances within array buckets to manage multiple keys with identical hash codes.
- **Dynamic Resizing (Re-hashing):** Monitoring the "Load Factor" (0.75) to trigger automatic capacity expansion, involving the creation of larger bucket arrays and the strategic re-insertion of all existing entries to maintain $O(1)$ average time complexity.
- **Defensive Programming:** Enforcing strict boundary checks for all array access operations to simulate lower-level memory management and prevent out-of-bounds errors.
- **Modular Architecture:** Demonstrating effective code reuse by importing and adapting a custom Linked List factory to serve as the internal storage engine for the HashMap.
- **Test-Driven Development (TDD):** Engineering a comprehensive Jest test suite to verify data integrity before and after bucket expansion, duplicate handling in sets, and full CRUD functionality.

## Functionality Overview

### HashMap

- `set(key, value)`: Adds or updates a key-value pair.
- `get(key)`: Retrieves the value associated with a key, or `null` if not found.
- `has(key)`: Returns a boolean indicating if a key exists in the map.
- `remove(key)`: Deletes an entry and returns a success boolean.
- `length()`: Returns the total number of unique keys stored.
- `clear()`: Efficiently resets the map to an empty state.
- `keys()`, `values()`, `entries()`: Returns flat arrays of the map's contents.

### HashSet (Extra Credit)

- `add(key)`: Adds a unique key to the set; prevents duplicate entries.
- `has(key)`: Returns a boolean indicating if a key exists in the set.
- `remove(key)`: Deletes a key from the set and returns a success boolean.
- `length()`: Returns the total number of unique keys stored.
- `clear()`: Efficiently resets the set to an empty state using $O(1)$ re-initialization.
- `keys()`: Returns a flat array containing all the unique keys currently in the set.
