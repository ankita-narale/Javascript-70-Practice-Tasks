
let transactions = [];

for (let i = 1; i <= 50; i++) {
    transactions.push(i * 100);
}

// Add some invalid transactions
transactions[5] = 0;
transactions[10] = -500;
transactions[15] = -200;

let total = 0;
let validCount = 0;

for (let i = 0; i < transactions.length; i++) {

    let amount = transactions[i];

    if (amount <= 0) {
        console.log("Invalid Transaction Skipped");
        continue;
    }

    total = total + amount;
    validCount++;
}

console.log("Valid Transactions: " + validCount);
console.log("Total Valid Amount: Rs." + total);
