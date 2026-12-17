
let percentage = 75;
let skills = true;
let experience = 2;
let communicationScore = 80;

if (percentage < 60) {
    console.log("Rejected: Graduation percentage is below 60%");
}
else if (skills === false) {
    console.log("Rejected: Required skills are missing");
}
else if (experience < 1) {
    console.log("Rejected: Insufficient experience");
}
else if (communicationScore < 70) {
    console.log("Rejected: Communication score is low");
}
else {
    console.log("Candidate Shortlisted");
}
