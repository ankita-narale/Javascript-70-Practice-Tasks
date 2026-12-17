
let roomCategory = "Deluxe";
let customerType = "Regular";
let foodRequired = true;
let laundryRequired = true;

let roomCharge = 0;
let extraCharge = 0;
let discount = 0;

switch (roomCategory) {

    case "Standard":
        roomCharge = 2000;
        break;

    case "Deluxe":
        roomCharge = 4000;
        break;

    case "Suite":
        roomCharge = 7000;
        break;

    default:
        console.log("Invalid Room Category");
}

if (roomCharge > 0) {

    if (foodRequired) {
        extraCharge = extraCharge + 500;
    }

    if (laundryRequired) {
        extraCharge = extraCharge + 300;
    }

    if (customerType === "Regular") {
        discount = 10;
    }
    else if (customerType !== "New") {
        console.log("Invalid Customer Type");
    }

    if (customerType === "Regular" || customerType === "New") {

        let total = roomCharge + extraCharge;
        let finalAmount = total - (total * discount / 100);

        console.log("Room Charge: Rs." + roomCharge);
        console.log("Extra Services: Rs." + extraCharge);
        console.log("Discount: " + discount + "%");
        console.log("Final Amount: Rs." + finalAmount);
    }
}
