import * as lib from './src/algorithms.js';

console.log("--- ПРАКТИЧНА РОБОТА 3: ЦИКЛИ ---");

console.log("1. Kadane's ([-2,1,-3,4,-1,2,1,-5,4]):", lib.maxSubArray([-2,1,-3,4,-1,2,1,-5,4]));

console.log("2. Rotate Array ([1,2,3,4,5], k=2):", lib.rotateArray([1,2,3,4,5], 2));

const dups = [1, 1, 2, 2, 3];
const count = lib.removeDuplicates(dups);
console.log("3. Remove Duplicates:", count, "Array:", dups.slice(0, count));

console.log("4. Product Except Self ([1,2,3,4]):", lib.productExceptSelf([1,2,3,4]));

const matrix = [[1,2,3],[4,5,6],[7,8,9]];
console.log("5. Spiral Matrix:", lib.spiralOrder(matrix));
