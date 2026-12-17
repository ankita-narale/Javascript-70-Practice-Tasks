
let paymentMethod = "UPI";
let balance = 10000;
let amount = 2000;
let otpVerified = true;
let transactionStatus = "SUCCESS";

if (paymentMethod !== "UPI" && paymentMethod !== "CARD") {
    console.log("Invalid payment method");
}
else if (amount <= 0) {
    console.log("Invalid payment amount");
}
else if (balance < amount) {
    console.log("Insufficient balance");
}
else if (!otpVerified) {
    console.log("OTP verification failed");
}
else if (transactionStatus !== "SUCCESS") {
    console.log("Payment failed");
}
else {
    console.log("Payment Successful");
}
