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
 * @return {boolean}
 */
var isSymmetric = function (root) {
  const isTreeSymmetric = function (left, right) {
    if (!left || !right) {
      return !left && !right;
    }

    return (
      isTreeSymmetric(left.left, right.right) &&
      isTreeSymmetric(left.right, right.left) &&
      left.val === right.val
    );
  };

  return isTreeSymmetric(root.left, root.right);
};
