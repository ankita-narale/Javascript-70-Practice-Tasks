
let locations = [
    { name: "Location A", available: true },
    { name: "Location B", available: false },
    { name: "Location C", available: true },
    { name: "Location D", available: true },
    { name: "Location E", available: true }
];

let fuel = 30;

for (let i = 0; i < locations.length; i++) {

    if (fuel <= 0) {
        console.log("Fuel Empty! Route Stopped.");
        break;
    }

    if (locations[i].available === false) {
        console.log(locations[i].name + " Unavailable - Skipped");
        continue;
    }

    console.log("Delivery Completed: " + locations[i].name);

    fuel = fuel - 10;

    console.log("Remaining Fuel: " + fuel);
}

if (fuel === 0) {
    console.log("Fuel Empty! Route Stopped.");
}
