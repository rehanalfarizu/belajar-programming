const root = {
  key: 5,
  left: { key: 2, left: null, right: null },
  right: { key: 8, left: null, right: null },
};

function printInOrder(node) {
  if (node === null) return;
  printInOrder(node.left);
  console.log(node.key);
  printInOrder(node.right);
}

printInOrder(root);
