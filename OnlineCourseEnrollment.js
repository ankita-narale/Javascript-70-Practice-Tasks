
let course = "JavaScript";
let prerequisiteCompleted = true;

switch (course) {

    case "Python":
        if (prerequisiteCompleted) {
            console.log("Eligible for Python Enrollment");
        }
        else {
            console.log("Not Eligible: Basic Computer Knowledge Required");
        }
        break;

    case "Java":
        if (prerequisiteCompleted) {
            console.log("Eligible for Java Enrollment");
        }
        else {
            console.log("Not Eligible: Basic Programming Required");
        }
        break;

    case "JavaScript":
        if (prerequisiteCompleted) {
            console.log("Eligible for JavaScript Enrollment");
        }
        else {
            console.log("Not Eligible: HTML and CSS Required");
        }
        break;

    case "Data Science":
        if (prerequisiteCompleted) {
            console.log("Eligible for Data Science Enrollment");
        }
        else {
            console.log("Not Eligible: Python and Mathematics Required");
        }
        break;

    default:
        console.log("Invalid Course Category");
}
