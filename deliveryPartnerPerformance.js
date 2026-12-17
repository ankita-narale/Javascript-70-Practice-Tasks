
let deliveryTimes = [
    20, 25, 35, 45, 70,
    15, 30, 55, 65, 80,
    28, 40, 50, 75, 90,
    18, 32, 60, 85, 22
];

let within30 = 0;
let between30And60 = 0;
let after60 = 0;

for (let i = 0; i < deliveryTimes.length; i++) {

    let time = deliveryTimes[i];

    if (time <= 30) {
        within30++;
    }
    else if (time <= 60) {
        between30And60++;
    }
    else {
        after60++;
    }
}

console.log("Within 30 Minutes: " + within30);
console.log("Between 30 and 60 Minutes: " + between30And60);
console.log("After 60 Minutes: " + after60);
console.log("Total Orders: " + deliveryTimes.length);
