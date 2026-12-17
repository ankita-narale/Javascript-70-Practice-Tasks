
let coachType = "3AC";
let passengerCategory = "Senior";

let price = 0;
let discount = 0;

switch (coachType) {
    case "SL":
        price = 300;
        break;

    case "3AC":
        price = 800;
        break;

    case "2AC":
        price = 1200;
        break;

    case "1AC":
        price = 2000;
        break;

    default:
        console.log("Invalid Coach Type");
}

if (price > 0) {
    switch (passengerCategory) {
        case "Senior":
            discount = 20;
            break;

        case "Child":
            discount = 50;
            break;

        case "General":
            discount = 0;
            break;

        default:
            console.log("Invalid Passenger Category");
    }

    if (passengerCategory === "Senior" ||
        passengerCategory === "Child" ||
        passengerCategory === "General") {

        let finalPrice = price - (price * discount / 100);

        console.log("Coach Type: " + coachType);
        console.log("Original Price: Rs." + price);
        console.log("Discount: " + discount + "%");
        console.log("Final Ticket Price: Rs." + finalPrice);
    }
}
