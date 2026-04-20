const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function isPalindrome(str) {
    let cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    let left = 0;
    let right = cleaned.length - 1;

    while (left < right) {
        if (cleaned.charAt(left) !== cleaned.charAt(right)) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

// Take input from user
rl.question("Enter a string: ", function(input) {
    if (isPalindrome(input)) {
        console.log(input + " is a palindrome");
    } else {
        console.log(input + " is not a palindrome");
    }
    rl.close();
});