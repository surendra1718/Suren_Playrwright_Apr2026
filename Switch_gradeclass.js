// Function to evaluate student's grade
function getStudentGrade(score) {
    let grade; // declare variable

    switch (true) {
        case (score >= 90 && score <= 100):
            grade = "A";
            break;

        case (score >= 80 && score < 90):
            grade = "B";
            break;

        case (score >= 70 && score < 80):
            grade = "C";
            break;

        case (score >= 60 && score < 70):
            grade = "D";
            break;

        case (score >= 0 && score < 60):
            grade = "F";
            break;

        default:
            grade = "Invalid score";
    }

    return grade;
}

// Call the function and print result
let studentScore = 85;
let result = getStudentGrade(studentScore);

console.log("Score:", studentScore);
console.log("Grade:", result);