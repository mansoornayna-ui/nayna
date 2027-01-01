var permute = function(nums) {
    let result = [];
    let path = [];
    let used = [];

    function backtrack() {

        // If all numbers are selected
        if (path.length === nums.length) {
            result.push([...path]);
            return;
        }

        for (let i = 0; i < nums.length; i++) {

            if (used[i]) {
                continue;
            }

            // Choose
            path.push(nums[i]);
            used[i] = true;

            // Explore
            backtrack();

            // Undo choice
            path.pop();
            used[i] = false;
        }
    }

    backtrack();

    return result;
};