// 1. Create a function that takes a number as a parameter
function checkNumberType(num) {

    // 3. Use conditional statements
    if (num > 0) {
        return "Positive";
    } else if (num < 0) {
        return "Negative";
    } else {
        return "Zero";
    }
}

// 2. Declare and initialize the variable
let number = -5;

// 5. Call the function and print the result
let result = checkNumberType(number);
console.log("The number is:", result);