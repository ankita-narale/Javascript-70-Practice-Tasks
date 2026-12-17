
let availableStock = 5;
let minimumStock = 10;
let pendingOrders = 8;

if (availableStock < 0 || minimumStock < 0 || pendingOrders < 0) {
    console.log("Invalid stock details");
}
else if (availableStock === 0) {
    console.log("Out of Stock");
}
else if (availableStock <= minimumStock && pendingOrders > 0) {
    console.log("Reorder Required");
}
else if (availableStock <= minimumStock) {
    console.log("Low Stock");
}
else {
    console.log("In Stock");
}
