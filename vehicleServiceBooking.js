
let vehicleType = "Car";
let serviceType = "Full";
let washingRequired = true;

let charge = 0;

switch (vehicleType) {

    case "Bike":
        switch (serviceType) {
            case "General":
                charge = 500;
                break;

            case "Full":
                charge = 1000;
                break;

            default:
                console.log("Invalid Service Type");
        }
        break;

    case "Car":
        switch (serviceType) {
            case "General":
                charge = 1500;
                break;

            case "Full":
                charge = 3000;
                break;

            default:
                console.log("Invalid Service Type");
        }
        break;

    case "Truck":
        switch (serviceType) {
            case "General":
                charge = 3000;
                break;

            case "Full":
                charge = 5000;
                break;

            default:
                console.log("Invalid Service Type");
        }
        break;

    default:
        console.log("Invalid Vehicle Type");
}

if (charge > 0) {

    if (washingRequired) {
        charge = charge + 200;
    }

    console.log("Vehicle: " + vehicleType);
    console.log("Service: " + serviceType);
    console.log("Total Service Charge: Rs." + charge);
}
