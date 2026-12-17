
let age = 30;
let vehicleType = "Car";
let accidents = 1;
let premium = 0;

if (age < 18 || age > 65) {
    console.log("Rejected: Age is not eligible");
}
else if (vehicleType !== "Car" && vehicleType !== "Bike") {
    console.log("Rejected: Invalid vehicle type");
}
else if (accidents > 2) {
    console.log("Rejected: Too many previous accidents");
}
else {
    if (vehicleType === "Car") {
        premium = 8000;
    }
    else {
        premium = 4000;
    }

    if (accidents > 0) {
        premium = premium + (premium * 0.20);
    }

    console.log("Insurance Approved");
    console.log("Insurance Premium: Rs." + premium);
}
