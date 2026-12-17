
let loanAmount = 50000;
let monthlyPayment = 10000;
let interestRate = 1;

let month = 0;

if (loanAmount <= 0 || monthlyPayment <= 0 || interestRate < 0) {
    console.log("Invalid Loan Details");
}
else {
    while (loanAmount > 0) {

        let interest = loanAmount * interestRate / 100;

        loanAmount = loanAmount + interest;

        if (monthlyPayment <= interest) {
            console.log("Payment is insufficient to repay the loan");
            break;
        }

        loanAmount = loanAmount - monthlyPayment;

        if (loanAmount < 0) {
            loanAmount = 0;
        }

        month++;

        console.log("Month: " + month);
        console.log("Outstanding Balance: Rs." + loanAmount);
    }

    if (loanAmount === 0) {
        console.log("Loan Fully Repaid!");
        console.log("Total Months: " + month);
    }
}
