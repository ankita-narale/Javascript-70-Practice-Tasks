
let seats = [];

let totalRows = 3;
let totalSeats = 4;

// Create cinema seating arrangement
for (let i = 0; i < totalRows; i++) {
    seats[i] = [];

    for (let j = 0; j < totalSeats; j++) {
        seats[i][j] = "O";
    }
}

// Booking requests
let bookings = [
    { row: 1, seat: 2 },
    { row: 2, seat: 3 },
    { row: 1, seat: 2 },
    { row: 3, seat: 4 }
];

// Process bookings
for (let i = 0; i < bookings.length; i++) {

    let row = bookings[i].row - 1;
    let seat = bookings[i].seat - 1;

    if (row < 0 || row >= totalRows ||
        seat < 0 || seat >= totalSeats) {
        console.log("Invalid Seat Number");
        continue;
    }

    if (seats[row][seat] === "X") {
        console.log("Seat Already Booked");
        continue;
    }

    seats[row][seat] = "X";
    console.log("Booking Successful");
}

// Display updated seating layout
console.log("Updated Cinema Seating:");

for (let i = 0; i < totalRows; i++) {
    console.log("Row " + (i + 1) + ": " + seats[i].join(" "));
}
