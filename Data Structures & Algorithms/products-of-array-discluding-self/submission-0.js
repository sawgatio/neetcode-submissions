class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let mul = 1;
        let zeroCount = 0;
        let n = nums.length;
        for(let i=0; i<n; i++){
            if(nums[i] == 0){
                zeroCount++;
            }else{
                mul *= nums[i];
            }
        }
        let res = [];
        for(let i=0; i<n;i++){
            if(zeroCount > 1){
                res.push(0);
            } else if(zeroCount === 1){
                res.push(nums[i] === 0 ? mul : 0);
            } else {
                res.push(mul / nums[i]);
            }
        }
        return res;
    }
}
