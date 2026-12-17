
let dailySales = [5000, 7000, 8000, 10000, 12000];

let monthlyTarget = 30000;
let totalSales = 0;
let days = 0;

while (totalSales < monthlyTarget && days < dailySales.length) {

    totalSales = totalSales + dailySales[days];

    days++;

    console.log("Day " + days + ": Total Sales = " + totalSales);
}

if (totalSales >= monthlyTarget) {
    console.log("Monthly Target Achieved!");
    console.log("Days Required: " + days);
}
else {
    console.log("Target Not Achieved");
}
