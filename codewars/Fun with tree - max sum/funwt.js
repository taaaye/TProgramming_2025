function maxSum(root) {
       if (root === null) {
        return 0;
    }

        function findMaxPathSum(node) {
         if (node === null) {
            return 0;
        }

         if (node.left === null && node.right === null) {
            return node.value;
        }

        const leftSum = findMaxPathSum(node.left);
        const rightSum = findMaxPathSum(node.right);


        if (node.left === null) {
            return node.value + rightSum;
        }

        if (node.right === null) {
            return node.value + leftSum;
        }

        return node.value + Math.max(leftSum, rightSum);
    }

    return findMaxPathSum(root);
}
