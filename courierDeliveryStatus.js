
let deliveryStatus = "READY";
let paymentStatus = "PAID";

if (deliveryStatus === "RETURNED") {
    console.log("Courier Returned");
}
else if (deliveryStatus === "DELIVERED") {
    console.log("Courier Delivered Successfully");
}
else if (paymentStatus !== "PAID") {
    console.log("Courier Held: Payment Not Completed");
}
else if (deliveryStatus === "READY") {
    console.log("Courier Dispatched");
}
else if (deliveryStatus === "IN_TRANSIT") {
    console.log("Courier Dispatched - In Transit");
}
else {
    console.log("Invalid Delivery Status");
}
