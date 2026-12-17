
let ticketValid = true;
let checkInCompleted = true;
let idValid = true;
let passengerArrivalTime = 10.30;
let boardingClosingTime = 10.45;

if (!ticketValid) {
    console.log("Boarding Rejected: Invalid ticket");
}
else if (!checkInCompleted) {
    console.log("Boarding Rejected: Check-in not completed");
}
else if (!idValid) {
    console.log("Boarding Rejected: Invalid identity document");
}
else if (passengerArrivalTime >= boardingClosingTime) {
    console.log("Boarding Rejected: Boarding time is closed");
}
else {
    console.log("Boarding Allowed");
}
