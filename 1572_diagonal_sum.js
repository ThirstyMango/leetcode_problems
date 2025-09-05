/**
 * @param {number[][]} mat
 * @return {number}
 */
var diagonalSum = function (mat) {
  let sum = 0;
  const size = mat.length;
  for (let i = 0; i < size; i++) {
    sum += mat[i][i];
  }
  for (let j = 0; j < size; j++) {
    sum += mat[size - j - 1][j];
  }
  if (size % 2 === 1) {
    let middleIndex = Math.floor(size / 2);
    sum -= mat[middleIndex][middleIndex];
  }
  return sum;
};
