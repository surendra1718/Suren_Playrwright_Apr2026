// 1. Create a function named isOddOrEven that takes a number as a parameter
function isOddOrEven(num) {

    // 3. Use a conditional statement to check if the number is divisible by 2
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

// 2. Declare and initialize the variable
let number = 100;

// 4. Call the function and print the result
let result = isOddOrEven(number);
console.log("The number is:", result);