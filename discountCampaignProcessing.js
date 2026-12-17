
let orders = [];

for (let i = 1; i <= 100; i++) {
    orders.push(i * 500);
}

let campaignBudget = 5000;
let discountPerOrder = 100;
let processedOrders = 0;

for (let i = 0; i < orders.length; i++) {

    let orderAmount = orders[i];

    if (orderAmount < 1000) {
        console.log("Order Skipped: Below Rs.1000");
        continue;
    }

    if (campaignBudget < discountPerOrder) {
        console.log("Campaign Budget Exhausted!");
        break;
    }

    campaignBudget = campaignBudget - discountPerOrder;
    processedOrders++;

    console.log("Order Amount: Rs." + orderAmount);
    console.log("Discount Applied: Rs." + discountPerOrder);
}

console.log("Processed Orders: " + processedOrders);
console.log("Remaining Budget: Rs." + campaignBudget);
