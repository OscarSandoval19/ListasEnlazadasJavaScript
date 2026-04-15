const SimpleNode = require("./SimpleNode");

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this._size = 0;
  }

  addFirst(value) {
    const newNode = new SimpleNode(value);
    newNode.next = this.head;
    this.head = newNode;
    if (this.tail === null) {
      this.tail = newNode;
    }
    this._size++;
  }

  addLast(value) {
    const newNode = new SimpleNode(value);
    if (this.tail === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this._size++;
  }

  removeFirst() {
    if (this.head === null) {
      return null;
    }
    const value = this.head.value;
    this.head = this.head.next;
    if (this.head === null) {
      this.tail = null;
    }
    this._size--;
    return value;
  }

  contains(value) {
    let current = this.head;
    while (current !== null) {
      if (this._isSameValue(current.value, value)) {
        return true;
      }
      current = current.next;
    }
    return false;
  }

  // Retos

  countOccurrences(value) {
    let count = 0;
    let current = this.head;
    while (current !== null) {
      if (this._isSameValue(current.value, value)) {
        count++;
      }
      current = current.next;
    }
    return count;
  }

  clean() {
    const previousSize = this._size;
    this.head = null;
    this.tail = null;
    this._size = 0;
    return previousSize; 
  }

  reverseInPlace() {
    if (this._size <= 1) return;

    let prev = null;
    let current = this.head;
    let next = null;
    
    this.tail = this.head;

    while (current !== null) {
      next = current.next;  
      current.next = prev;  
      prev = current;       
      current = next;       
    }
    
    this.head = prev; 
  }

  removeDuplicates() {
    if (this._size <= 1) return;

    let current = this.head;
    while (current !== null) {
      let runner = current;
    
      while (runner.next !== null) {
        if (this._isSameValue(current.value, runner.next.value)) {
          
          if (runner.next === this.tail) {
            this.tail = runner;
          }
          runner.next = runner.next.next;
          this._size--;
        } else {
          runner = runner.next;
        }
      }
      current = current.next;
    }
  }


  size() {
    return this._size;
  }

  isEmpty() {
    return this._size === 0;
  }

  toString() {
    let out = "[";
    let current = this.head;
    while (current !== null) {
      out += String(current.value);
      if (current.next !== null) {
        out += ", ";
      }
      current = current.next;
    }
    out += "]";
    return out;
  }

  _isSameValue(left, right) {
    return left === right;
  }
}

module.exports = SinglyLinkedList;