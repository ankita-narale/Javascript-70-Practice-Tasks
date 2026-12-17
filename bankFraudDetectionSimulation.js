
let transactions = [
    5000, 10000, 2000, 35000, 40000,
    1000, 5000, 6000, 2000, 3000,
    4000, 5000, 6000, 7000, 8000,
    9000, 1000, 2000, 3000, 4000
];

let balance = 100000;
let threshold = 30000;
let consecutiveCount = 0;

for (let i = 0; i < transactions.length; i++) {

    let amount = transactions[i];

    console.log("Transaction: Rs." + amount);

    // Check suspicious transaction
    if (amount > 50000) {
        console.log("Critical Fraud Alert: Transaction Above Rs.50000");
        break;
    }

    // Check consecutive transactions
    if (amount > threshold) {
        consecutiveCount++;
    }
    else {
        consecutiveCount = 0;
    }

    if (consecutiveCount >= 2) {
        console.log("Critical Fraud Alert: Consecutive High Transactions");
        break;
    }

    // Update balance
    balance = balance - amount;

    console.log("Remaining Balance: Rs." + balance);

    if (balance < 0) {
        console.log("Critical Fraud Alert: Negative Balance");
        break;
    }
}

console.log("Final Balance: Rs." + balance);
