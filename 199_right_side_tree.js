/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[]}
 */

var rightSideView = function (root) {
  if (!root) {
    return [];
  }

  root.depth = 0;
  const queue = [root];
  const rightTraversal = [];

  while (queue.length > 0) {
    curr = queue.shift();

    cDepth = curr.depth + 1;

    if (curr.left) {
      queue.push(curr.left);
      curr.left.depth = cDepth;
    }

    if (curr.right) {
      queue.push(curr.right);
      curr.right.depth = cDepth;
    }

    if (queue.length > 0 && queue[0].depth > curr.depth) {
      rightTraversal.push(curr.val);
    }
  }

  rightTraversal.push(curr.val);
  return rightTraversal;
};
