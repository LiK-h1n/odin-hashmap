function createHashMap() {
  let _loadFactor = 0.75;
  let _capacity = 16;

  const hash = (key) => {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % _capacity;
    }

    return hashCode;
  };

  return { hash };
}

export { createHashMap };
