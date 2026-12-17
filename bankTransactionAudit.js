
let transactions = [
    500, 50, 2000, 80, 5000, 150000, 3000, 700
];

for (let i = 0; i < transactions.length; i++) {

    let amount = transactions[i];

    if (amount > 100000) {
        console.log("Suspicious Transaction Detected!");
        console.log("Amount: Rs." + amount);
        console.log("Audit Stopped!");
        break;
    }

    if (amount < 100) {
        console.log("Transaction Below Rs.100 - Skipped");
        continue;
    }

    console.log("Valid Transaction: Rs." + amount);
}
