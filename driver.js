import { Tree } from './Tree.js';

// Função auxiliar para desenhar a árvore no terminal
const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) return;
  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
};

// Função para imprimir todas as travessias de forma limpa
const printAllTraversals = (treeInstance) => {
  const temp = [];

  temp.length = 0;
  treeInstance.levelOrderForEach(val => temp.push(val));
  console.log(`Level Order: [ ${temp.join(', ')} ]`);

  temp.length = 0;
  treeInstance.preOrderForEach(val => temp.push(val));
  console.log(`Preorder:    [ ${temp.join(', ')} ]`);

  temp.length = 0;
  treeInstance.inOrderForEach(val => temp.push(val));
  console.log(`Inorder:     [ ${temp.join(', ')} ]`);

  temp.length = 0;
  treeInstance.postOrderForEach(val => temp.push(val));
  console.log(`Postorder:   [ ${temp.join(', ')} ]`);
};

// 1. Criar uma função que gera um array de números aleatórios menores que 100
// Vamos gerar 15 números como exemplo
const generateRandomArray = (size) => {
  const arr = [];
  while (arr.length < size) {
    const randomNum = Math.floor(Math.random() * 100); // 0 a 99
    arr.push(randomNum);
  }
  return arr;
};

console.log("=========================================================");
console.log("STEP 1 & 2: CREATING RANDOM TREE & CONFIRMING BALANCE");
console.log("=========================================================");
const randomNumbers = generateRandomArray(15);
console.log(`Generated numbers: [ ${randomNumbers.join(', ')} ]\n`);

const myTree = new Tree(randomNumbers);
prettyPrint(myTree.root);
console.log(`\nIs the tree balanced? -> ${myTree.isBalanced()}\n`);

console.log("=========================================================");
console.log("STEP 3: PRINTING ALL TRAVERSALS (BALANCED)");
console.log("=========================================================");
printAllTraversals(myTree);
console.log("");

console.log("=========================================================");
console.log("STEP 4 & 5: UNBALANCING THE TREE (> 100) & CONFIRMING");
console.log("=========================================================");
console.log("Inserting 105, 120, 150, 180, 200...");
myTree.insert(105);
myTree.insert(120);
myTree.insert(150);
myTree.insert(180);
myTree.insert(200);

prettyPrint(myTree.root);
console.log(`\nIs the tree balanced now? -> ${myTree.isBalanced()}\n`);

console.log("=========================================================");
console.log("STEP 6 & 7: REBALANCING THE TREE & CONFIRMING BALANCE");
console.log("=========================================================");
myTree.rebalance();
prettyPrint(myTree.root);
console.log(`\nIs the tree balanced after rebalance()? -> ${myTree.isBalanced()}\n`);

console.log("=========================================================");
console.log("STEP 8: PRINTING ALL TRAVERSALS (REBALANCED)");
console.log("=========================================================");
printAllTraversals(myTree);
console.log("=========================================================");