
let scores = [
    75, 90, 85, 95, 60,
    88, 92, 70, 98, 65,
    82, 78, 91, 55, 87,
    96, 72, 89, 99, 68
];

let highest = -Infinity;
let secondHighest = -Infinity;
let lowest = Infinity;
let above80 = 0;

for (let i = 0; i < scores.length; i++) {

    let score = scores[i];

    if (score > highest) {
        secondHighest = highest;
        highest = score;
    }
    else if (score > secondHighest && score < highest) {
        secondHighest = score;
    }

    if (score < lowest) {
        lowest = score;
    }

    if (score > 80) {
        above80++;
    }
}

console.log("Highest Score: " + highest);
console.log("Second Highest Score: " + secondHighest);
console.log("Lowest Score: " + lowest);
console.log("Players Scoring Above 80: " + above80);
