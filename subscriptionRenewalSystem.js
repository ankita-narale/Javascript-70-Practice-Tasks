
let expiryDate = new Date("2026-11-15");
let today = new Date("2026-11-21");

let paymentStatus = "SUCCESS";
let autoRenewal = true;

if (expiryDate >= today) {
    if (paymentStatus === "SUCCESS") {
        console.log("Subscription Active");
    }
    else {
        console.log("Subscription Active - Payment Pending");
    }
}
else {
    if (autoRenewal) {
        if (paymentStatus === "SUCCESS") {
            console.log("Subscription Renewed Successfully");
        }
        else {
            console.log("Renewal Failed: Payment Pending");
        }
    }
    else {
        console.log("Subscription Expired");
    }
}
