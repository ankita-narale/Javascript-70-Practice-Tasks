
let restaurantOpen = true;
let onlineOrder = true;
let foodAvailable = true;
let deliveryAvailable = false;

if (!restaurantOpen) {
    console.log("Restaurant is closed");
}
else if (!onlineOrder) {
    console.log("Online orders are not accepted");
}
else if (!foodAvailable) {
    console.log("Selected food item is unavailable");
}
else if (!deliveryAvailable) {
    console.log("Delivery is not available in your location");
}
else {
    console.log("Food order placed successfully");
}
