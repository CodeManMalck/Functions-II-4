// Write your code below
function findLongestWord(str1, str2, str3) {
    var longest = str1;
    if (longest.length < str2.length) {
        longest = str2;
    }
    if (longest.length < str3.length) {
        longest = str3;
    }
    return longest;
}

var output = findLongestWord('a', 'be', 'see');

console.log(output); // --> 'see'