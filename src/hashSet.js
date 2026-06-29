import { createLinkedList } from "../../odin-linked-lists/src/linkedList";

function createHashSet() {
  const _loadFactor = 0.75;
  let _capacity = 16;
  let _buckets = new Array(_capacity);
  let _length = 0;

  const _indexValid = (index) => {
    if (index < 0 || index >= _buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    return true;
  };

  const _findNodeByKey = (linkedList, key) => {
    let tempNode = linkedList.getHeadNode();

    while (tempNode !== null && tempNode !== undefined) {
      if (tempNode.value === key) {
        return tempNode;
      }
      tempNode = tempNode.nextNode;
    }

    return null;
  };

  const _findNodeIndexByKey = (linkedList, key) => {
    let tempNode = linkedList.getHeadNode();
    let index = 0;

    while (tempNode !== null && tempNode !== undefined) {
      if (tempNode.value === key) {
        return index;
      }
      tempNode = tempNode.nextNode;
      index++;
    }

    return -1;
  };

  const hash = (key) => {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % _capacity;
    }

    return hashCode;
  };

  const add = (key) => {
    const index = hash(key);

    if (_indexValid(index)) {
      if (_buckets[index] === undefined) {
        let linkedList = createLinkedList();

        linkedList.append(key);
        _buckets[index] = linkedList;
        ++_length;
      } else {
        let linkedList = _buckets[index];
        let node = _findNodeByKey(linkedList, key);

        if (node === null) {
          linkedList.append(key);
          ++_length;
        }
      }
    }

    if (_length / _capacity > _loadFactor) {
      const array = keys();

      _capacity *= 2;
      _buckets = new Array(_capacity);
      _length = 0;

      array.forEach((key) => {
        add(key);
      });
    }
  };

  const has = (key) => {
    const index = hash(key);

    if (_indexValid(index)) {
      if (_buckets[index] === undefined) {
        return false;
      } else {
        let linkedList = _buckets[index];
        let node = _findNodeByKey(linkedList, key);

        if (node === null) {
          return false;
        } else {
          return true;
        }
      }
    }
  };

  const length = () => _length;

  const remove = (key) => {
    const index = hash(key);

    if (_indexValid(index)) {
      if (_buckets[index] === undefined) {
        return false;
      } else {
        let linkedList = _buckets[index];
        let nodeIndex = _findNodeIndexByKey(linkedList, key);

        if (nodeIndex === -1) {
          return false;
        } else {
          linkedList.removeAt(nodeIndex);
          --_length;

          return true;
        }
      }
    }
  };

  const clear = () => {
    _buckets = new Array(_capacity);
    _length = 0;
  };

  const keys = () => {
    const array = [];

    _buckets.forEach((bucket) => {
      if (bucket !== undefined) {
        let tempNode = bucket.getHeadNode();

        while (tempNode != null) {
          array.push(tempNode.value);
          tempNode = tempNode.nextNode;
        }
      }
    });

    return array;
  };

  return { add, has, length, remove, clear, keys };
}

export { createHashSet };
