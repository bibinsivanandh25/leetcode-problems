/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    let stack = [];

    for(const char of s){
        if(stack.length > 0){
            let last = stack[stack.length - 1];
            let diff = Math.abs(char.charCodeAt(0) - last.charCodeAt(0));

            if(diff === 1 || diff === 25){
                stack.pop()
                continue;
            }
        }
        stack.push(char)
    }
    return stack.join("")
};