
let questions = [true, false, true, true, false];

let totalTime = 4;
let timeUsed = 0;

let attempted = 0;
let skipped = 0;

for (let i = 0; i < questions.length; i++) {

    if (timeUsed >= totalTime) {
        console.log("Time Limit Reached!");
        skipped += questions.length - i;
        break;
    }

    if (questions[i] === true) {
        attempted++;
        console.log("Question " + (i + 1) + ": Attempted");
    }
    else {
        skipped++;
        console.log("Question " + (i + 1) + ": Skipped");
    }

    timeUsed++;
}

console.log("Attempted Questions: " + attempted);
console.log("Skipped Questions: " + skipped);
console.log("Time Used: " + timeUsed + " minutes");
