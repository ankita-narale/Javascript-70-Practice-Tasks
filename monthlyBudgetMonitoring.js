
let budget = 20000;

let expenses = [3000, 4000, 5000, 6000, 4000];

let totalExpenses = 0;
let i = 0;

while (i < expenses.length) {

    let expense = expenses[i];

    if (expense <= 0) {
        console.log("Invalid Expense");
        i++;
        continue;
    }

    totalExpenses += expense;

    console.log("Expense: Rs." + expense);
    console.log("Total Expenses: Rs." + totalExpenses);

    if (totalExpenses > budget) {
        console.log("Budget Exceeded!");
        break;
    }

    i++;
}

if (totalExpenses <= budget) {
    console.log("Remaining Budget: Rs." +
        (budget - totalExpenses));
}
else {
    console.log("Excess Spending: Rs." +
        (totalExpenses - budget));
}
