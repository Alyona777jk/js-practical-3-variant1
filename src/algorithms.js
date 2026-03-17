/**
 * 1. Maximum Subarray Sum (Kadane's Algorithm)
 * Часова складність: O(n)
 */
export const maxSubArray = (nums) => {
    let maxSoFar = nums[0];
    let maxEndingHere = nums[0];
    for (let i = 1; i < nums.length; i++) {
        maxEndingHere = Math.max(nums[i], maxEndingHere + nums[i]);
        maxSoFar = Math.max(maxSoFar, maxEndingHere);
    }
    return maxSoFar;
};

/**
 * 2. Rotate Array (In-place reversal)
 * Часова складність: O(n)
 */
export const rotateArray = (nums, k) => {
    k %= nums.length;
    const reverse = (arr, start, end) => {
        while (start < end) {
            [arr[start], arr[end]] = [arr[end], arr[start]];
            start++;
            end--;
        }
    };
    reverse(nums, 0, nums.length - 1);
    reverse(nums, 0, k - 1);
    reverse(nums, k, nums.length - 1);
    return nums;
};

/**
 * 3. Remove Duplicates from Sorted Array
 * Часова складність: O(n)
 */
export const removeDuplicates = (nums) => {
    if (nums.length === 0) return 0;
    let i = 0;
    for (let j = 1; j < nums.length; j++) {
        if (nums[j] !== nums[i]) {
            i++;
            nums[i] = nums[j];
        }
    }
    return i + 1;
};

/**
 * 4. Product of Array Except Self
 * Часова складність: O(n), без ділення
 */
export const productExceptSelf = (nums) => {
    const n = nums.length;
    const res = new Array(n).fill(1);
    let left = 1, right = 1;
    for (let i = 0; i < n; i++) {
        res[i] *= left;
        left *= nums[i];
    }
    for (let i = n - 1; i >= 0; i--) {
        res[i] *= right;
        right *= nums[i];
    }
    return res;
};

/**
 * 5. Spiral Matrix
 * Часова складність: O(m*n)
 */
export const spiralOrder = (matrix) => {
    const res = [];
    if (matrix.length === 0) return res;
    let top = 0, bottom = matrix.length - 1;
    let left = 0, right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        for (let i = left; i <= right; i++) res.push(matrix[top][i]);
        top++;
        for (let i = top; i <= bottom; i++) res.push(matrix[i][right]);
        right--;
        if (top <= bottom) {
            for (let i = right; i >= left; i--) res.push(matrix[bottom][i]);
            bottom--;
        }
        if (left <= right) {
            for (let i = bottom; i >= top; i--) res.push(matrix[i][left]);
            left++;
        }
    }
    return res;
};
