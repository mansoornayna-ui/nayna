
var countAndSay = function(n) {
    let result = "1";

    for (let i = 1; i < n; i++) {
        let newStr = "";
        let count = 1;

        for (let j = 0; j < result.length; j++) {

            if (result[j] === result[j + 1]) {
                count++;
            } else {
                newStr += count + result[j];
                count = 1;
            }
        }

        result = newStr;
    }

    return result;
};

console.log(countAndSay(4)); // "1211"
