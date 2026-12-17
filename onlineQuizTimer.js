
let correctAnswers = ["A", "B", "C", "D", "A"];

let userAnswers = ["A", "X", "B", "C", "D"];

let maxAttempts = 5;
let attempts = 0;
let score = 0;
let i = 0;

while (i < correctAnswers.length && attempts < maxAttempts) {

    let answer = userAnswers[i];

    attempts++;

    if (!["A", "B", "C", "D"].includes(answer)) {
        console.log("Invalid Answer. Skipped.");
        i++;
        continue;
    }

    if (answer === correctAnswers[i]) {
        score++;
        console.log("Correct Answer!");
    }
    else {
        console.log("Wrong Answer!");
    }

    i++;
}

if (attempts === maxAttempts && i < correctAnswers.length) {
    console.log("Maximum Attempts Exhausted!");
}

console.log("Total Attempts: " + attempts);
console.log("Questions Processed: " + i);
console.log("Final Score: " + score);
