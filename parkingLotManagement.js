
let capacity = 3;
let occupied = 0;

let operations = [
    "ENTRY",
    "ENTRY",
    "ENTRY",
    "ENTRY",
    "EXIT",
    "ENTRY",
    "EXIT"
];

let i = 0;

while (i < operations.length) {

    let operation = operations[i];

    if (operation === "ENTRY") {

        if (occupied < capacity) {
            occupied++;
            console.log("Vehicle Entered");
        }
        else {
            console.log("Parking Full! Entry Rejected");
        }
    }
    else if (operation === "EXIT") {

        if (occupied > 0) {
            occupied--;
            console.log("Vehicle Exited");
        }
        else {
            console.log("Parking Lot is Empty");
        }
    }
    else {
        console.log("Invalid Operation");
    }

    console.log("Occupied Spaces: " + occupied);

    i++;
}
