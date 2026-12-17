
let attendance = 95;
let projectCompletion = 90;
let clientFeedback = 9;
let deadlinesMet = true;

if (attendance < 60 || projectCompletion < 50 || clientFeedback < 5) {
    console.log("Performance: Poor");
}
else if (attendance >= 90 &&
         projectCompletion >= 90 &&
         clientFeedback >= 8 &&
         deadlinesMet) {
    console.log("Performance: Excellent");
}
else if (attendance >= 75 &&
         projectCompletion >= 75 &&
         clientFeedback >= 7 &&
         deadlinesMet) {
    console.log("Performance: Good");
}
else {
    console.log("Performance: Average");
}
