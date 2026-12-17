
let amount = 2800;

let notes500 = 0;
let notes200 = 0;
let notes100 = 0;

if (amount <= 0 || amount % 100 !== 0) {
    console.log("Invalid Withdrawal Amount");
}
else {
    notes500 = Math.floor(amount / 500);
    amount = amount % 500;

    notes200 = Math.floor(amount / 200);
    amount = amount % 200;

    notes100 = Math.floor(amount / 100);

    console.log("500 Notes: " + notes500);
    console.log("200 Notes: " + notes200);
    console.log("100 Notes: " + notes100);

    console.log("Total Notes: " +
        (notes500 + notes200 + notes100));
}
