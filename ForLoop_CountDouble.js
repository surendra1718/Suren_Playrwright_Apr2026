const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function calculateAmount(initialAmount, years) {
    return initialAmount * Math.pow(2, years - 1);
}

rl.question("Enter initial amount: ", function(initial) {
    rl.question("Enter number of years: ", function(years) {

        let initialAmount = Number(initial);
        let numYears = Number(years);

        if (isNaN(initialAmount) || isNaN(numYears) || numYears <= 0) {
            console.log("Please enter valid numbers.");
        } else {
            let result = calculateAmount(initialAmount, numYears);
            console.log("Final Amount after " + numYears + " years: " + result);
        }

        rl.close();
    });
});