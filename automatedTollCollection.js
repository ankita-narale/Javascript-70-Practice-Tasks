
let vehicles = [
    { type: "Car", fastTag: true, returnTrip: false },
    { type: "Bike", fastTag: false, returnTrip: true },
    { type: "Truck", fastTag: true, returnTrip: true },
    { type: "Car", fastTag: false, returnTrip: false }
];

let totalCollection = 0;

for (let i = 0; i < vehicles.length; i++) {

    let vehicle = vehicles[i];
    let toll = 0;

    switch (vehicle.type) {
        case "Car":
            toll = 100;
            break;

        case "Bike":
            toll = 50;
            break;

        case "Truck":
            toll = 200;
            break;

        default:
            console.log("Invalid Vehicle Type");
            continue;
    }

    if (vehicle.fastTag === true) {
        toll = toll - (toll * 10 / 100);
    }

    if (vehicle.returnTrip === true) {
        toll = toll / 2;
    }

    totalCollection = totalCollection + toll;

    console.log(vehicle.type + " Toll: Rs." + toll);
}

console.log("Total Vehicles: " + vehicles.length);
console.log("Total Toll Collection: Rs." + totalCollection);
