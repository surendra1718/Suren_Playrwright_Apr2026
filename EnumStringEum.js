"use strict";
/* 1. Create an enum named Environment with four values representing different stages of a
software development process: LOCAL, DEVELOPMENT, STAGING,
PRODUCTION.
2. Write a function named runTests that accepts an argument of type Environment. The
function should print a message indicating the environment against which the tests are
running.
3. The function runTests should be specified to return void, highlighting that it does not
return any data.
4. Include example calls to runTests using different enum values to demonstrate
the function's functionality */
var Environment;
(function (Environment) {
    Environment[Environment["LOCAL"] = 0] = "LOCAL";
    Environment[Environment["DEVELOPMENT"] = 1] = "DEVELOPMENT";
    Environment[Environment["STAGING"] = 2] = "STAGING";
    Environment[Environment["PRODUCTION"] = 3] = "PRODUCTION";
})(Environment || (Environment = {}));
function runTests(environment) {
    console.log(`Running tests against: ${Environment[environment]} environment`);
}
// Example calls
runTests(Environment.LOCAL);
runTests(Environment.DEVELOPMENT);
runTests(Environment.STAGING);
runTests(Environment.PRODUCTION);
