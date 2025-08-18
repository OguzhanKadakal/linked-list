class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  //adds a new node containing value to the end of the list
  append(value) {
    if (!this.head) {
      this.head = new Node(value, this.head);
      this.size++;
    } else {
      let current = this.head;
      while (current.nextNode) {
        current = current.nextNode;
      }
      current.nextNode = new Node(value);
      this.size++;
    }
  }

  //adds a new node containing value to the start of the list
  prepend(value) {
    this.head = new Node(value, this.head);
    this.size++;
  }

  //returns the total number of nodes in the list
  size() {
    return `Number of nodes in the list: ${this.size}`;
  }

  //returns the first node in the list
  head() {
    return this.head;
  }

  // returns the last node in the list
  tail() {
    if (!this.head) return null;
    let current = this.head;
    while (current.nextNode) {
      current = current.nextNode;
    }
    return current;
  }

  //returns the node at the given index
  at(index) {
    if (!this.head) return null;
    let current = this.head;
    for (let i = 0; i < index; i++) {
      if (!current) return null;
      current = current.nextNode;
    }
    return current;
  }

  //removes the last element from the list
  pop() {
    if (!this.head) return null;
    if (!this.head.nextNode) {
      // Only one node in the list
      const popped = this.head;
      this.head = null;
      this.size--;
      return `Last element removed from the list ${popped}`;
    }
    let current = this.head;
    let prev = null;
    while (current.nextNode) {
      prev = current;
      current = current.nextNode;
    }
    prev.nextNode = null;
    this.size--;
    return `Last element removed from the list ${current}`;
  }

  //returns true if the passed in value is in the list and
  contains(value) {
    if (!this.head) return false;
    let current = this.head;
    while (current) {
      if (current.value === value) {
        return true;
      }
      current = current.nextNode;
    }
    return false;
  }

  //returns the index of the node containing value, or null if not found.
  find(value) {
    if (!this.head) return null;
    let current = this.head;
    let index = 0;
    while (current) {
      if (current.value === value) {
        return index;
      }
      current = current.nextNode;
      index++;
    }
    return null;
  }

  // represents LinkedList objects as strings,
  toString() {
    if (!this.head) return null;
    let current = this.head;
    let result = "";
    while (current) {
      result += `( ${current.value} ) -> `;
      current = current.nextNode;
    }
    result += "null";
    return result;
  }

  // inserts a new node with the provided value at the given index
  insertAt(value, index) {
    if (index < 0 || index > this.size) return null;
    const newNode = new Node(value);
    if (index === 0) {
      newNode.nextNode = this.head;
      this.head = newNode;
    } else {
      let current = this.head;
      let prev = null;
      let i = 0;
      while (i < index) {
        prev = current;
        current = current.nextNode;
        i++;
      }
      prev.nextNode = newNode;
      newNode.nextNode = current;
    }
    this.size++;
  }
  // removes the node at the given index
  removeAt(index) {
    if (index < 0 || index >= this.size) return null;
    let current = this.head;
    if (index === 0) {
      this.head = current.nextNode;
      this.size--;
      return current;
    }
    let prev = null;
    let i = 0;
    while (i < index) {
      prev = current;
      current = current.nextNode;
      i++;
    }
    prev.nextNode = current.nextNode;
    this.size--;
    return current;
  }
}

export { LinkedList };
