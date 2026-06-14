import { Node } from './Node.js';

export class Tree {
  constructor(array) {
    const cleanArray = [...new Set(array)];
    cleanArray.sort((a, b) => a - b);
    this.root = this.buildTree(cleanArray);
  }

  buildTree(array) {
    if (array.length < 1) return null;
    
    const mid = Math.floor(array.length / 2);
    const node = new Node(array[mid]);

    node.left = this.buildTree(array.slice(0, mid));
    node.right = this.buildTree(array.slice(mid + 1));

    return node;
  }

  includes(value) {
    return this._includesRecursive(this.root, value);
  }

  _includesRecursive(node, value) {
    if (node === null) return false;
    if (value === node.data) return true;

    if (value < node.data) {
      return this._includesRecursive(node.left, value);
    } else {
      return this._includesRecursive(node.right, value);
    }
  }

  insert(value) {
    this.root = this._insertRecursive(this.root, value);
  }

  _insertRecursive(node, value) {
    if (node === null) return new Node(value);

    if (value < node.data) {
      node.left = this._insertRecursive(node.left, value);
    } else if (value > node.data) {
      node.right = this._insertRecursive(node.right, value);
    }
    return node;
  }

  deleteItem(value) {
    this.root = this._deleteRecursive(this.root, value);
  }

  _deleteRecursive(node, value) {
    if (node === null) return null;

    if (value < node.data) {
      node.left = this._deleteRecursive(node.left, value);
    } else if (value > node.data) {
      node.right = this._deleteRecursive(node.right, value);
    } else {
      if (node.left === null) return node.right;
      if (node.right === null) return node.left;

      const minRightNode = this._getMinValueNode(node.right);
      node.data = minRightNode.data;
      node.right = this._deleteRecursive(node.right, minRightNode.data);
    }
    return node;
  }

  _getMinValueNode(node) {
    let current = node;
    while (current.left !== null) {
      current = current.left;
    }
    return current;
  }

  levelOrderForEach(callback) {
    if (!callback || typeof callback !== 'function') throw new Error("Callback is required!");
    if (this.root === null) return;

    const queue = [this.root];
    while (queue.length > 0) {
      const currentNode = queue.shift();
      callback(currentNode.data);

      if (currentNode.left !== null) queue.push(currentNode.left);
      if (currentNode.right !== null) queue.push(currentNode.right);
    }
  }

  inOrderForEach(callback) {
    if (!callback || typeof callback !== 'function') throw new Error("Callback is required!");
    this._inOrder(this.root, callback);
  }

  _inOrder(node, callback) {
    if (node === null) return;
    this._inOrder(node.left, callback);
    callback(node.data);
    this._inOrder(node.right, callback);
  }

  preOrderForEach(callback) {
    if (!callback || typeof callback !== 'function') throw new Error("Callback is required!");
    this._preOrder(this.root, callback);
  }

  _preOrder(node, callback) {
    if (node === null) return;
    callback(node.data);
    this._preOrder(node.left, callback);
    this._preOrder(node.right, callback);
  }

  postOrderForEach(callback) {
    if (!callback || typeof callback !== 'function') throw new Error("Callback is required!");
    this._postOrder(this.root, callback);
  }

  _postOrder(node, callback) {
    if (node === null) return;
    this._postOrder(node.left, callback);
    this._postOrder(node.right, callback);
    callback(node.data);
  }

  height(value) {
    const targetNode = this._findNode(this.root, value);
    if (targetNode === null) return undefined;
    return this._calculateHeight(targetNode);
  }

  _findNode(node, value) {
    if (node === null || node.data === value) return node;
    return value < node.data ? this._findNode(node.left, value) : this._findNode(node.right, value);
  }

  _calculateHeight(node) {
    if (node === null) return -1;
    return Math.max(this._calculateHeight(node.left), this._calculateHeight(node.right)) + 1;
  }

  depth(value) {
    return this._depthRecursive(this.root, value, 0);
  }

  _depthRecursive(node, value, currentDepth) {
    if (node === null) return undefined;
    if (node.data === value) return currentDepth;
    return value < node.data 
      ? this._depthRecursive(node.left, value, currentDepth + 1)
      : this._depthRecursive(node.right, value, currentDepth + 1);
  }

  isBalanced() {
    return this._checkBalanceRecursive(this.root);
  }

  _checkBalanceRecursive(node) {
    if (node === null) return true;

    const leftHeight = this._calculateHeight(node.left);
    const rightHeight = this._calculateHeight(node.right);

    if (Math.abs(leftHeight - rightHeight) > 1) return false;

    return this._checkBalanceRecursive(node.left) && this._checkBalanceRecursive(node.right);
  }

  rebalance() {
    const newArray = [];
    this.levelOrderForEach((value) => newArray.push(value));
    newArray.sort((a, b) => a - b);
    this.root = this.buildTree(newArray);
  }
}