
let leaveType = "Casual";
let requestedDays = 3;

let remainingBalance = 0;

switch (leaveType) {

    case "Casual":
        remainingBalance = 12;
        break;

    case "Sick":
        remainingBalance = 10;
        break;

    case "Earned":
        remainingBalance = 15;
        break;

    default:
        console.log("Invalid Leave Type");
}

if (remainingBalance > 0) {

    if (requestedDays <= 0) {
        console.log("Invalid Leave Days");
    }
    else if (requestedDays <= remainingBalance) {
        console.log("Leave Approved");
        console.log("Leave Type: " + leaveType);
        console.log("Remaining Leave: " +
            (remainingBalance - requestedDays));
    }
    else {
        console.log("Leave Rejected: Insufficient Leave Balance");
    }
}
