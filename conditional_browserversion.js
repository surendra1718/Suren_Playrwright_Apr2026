// Global variables
const browserVersion = "chrome";
//const browserFirefox = "Firefox";
//const browserSafari = "Safari";

function checkBrowserVersion() {

    // Correct if condition
    if (browserVersion === "chrome") {
        
        // Local variable inside the function
        let localBrowserVersion = "Chrome 90";
        console.log("Browser version is:", localBrowserVersion);
    }

    // Accessing global variable inside the function
    console.log("Accessing browserVersion inside the function:", browserVersion);
}

checkBrowserVersion();

// Accessing global variable outside the function
console.log("Accessing browserVersion outside the function:", browserVersion);