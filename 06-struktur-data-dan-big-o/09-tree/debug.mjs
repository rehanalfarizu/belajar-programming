const root = { key: 5, left: { key: 2 }, right: { key: 8 } };

function printKeys(node) {
  if (node === undefined) return;
  printKeys(node.right);
  console.log(node.key);
  printKeys(node.left);
}

printKeys(root);
