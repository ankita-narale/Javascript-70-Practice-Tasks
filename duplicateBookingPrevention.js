
let totalSeats = 5;

let bookingRequests = [
    "A1", "A2", "A1", "A3", "A4", "A5", "A6"
];

let bookedSeats = [];

for (let i = 0; i < bookingRequests.length; i++) {

    let seat = bookingRequests[i];

    if (bookedSeats.includes(seat)) {
        console.log(seat + " Already Booked");
        continue;
    }

    bookedSeats.push(seat);

    console.log(seat + " Booking Successful");

    if (bookedSeats.length === totalSeats) {
        console.log("All Seats Occupied!");
        break;
    }
}

console.log("Total Booked Seats: " + bookedSeats.length);
