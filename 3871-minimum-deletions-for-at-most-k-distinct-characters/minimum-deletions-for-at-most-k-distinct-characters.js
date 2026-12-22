/**
 * @param {string} s
 * @param {number} k
 * @return {number}



 */
var minDeletion = function(s, k) {
    const freq = {};

    for(let char of s){
        freq[char] = (freq[char] || 0) + 1
    }

    const arr = Object.values(freq).sort((a,b) => a-b)

    let deletions = 0;
    let removeCount = arr.length - k

    for(let i = 0; i < removeCount; i++){
        deletions += arr[i]
    }
    return deletions;
};