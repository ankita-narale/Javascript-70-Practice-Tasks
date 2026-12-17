
let entranceScore = 75;
let percentage12th = 65;
let availableSeats = 10;
let category = "OBC";

let cutoff = 60;

if (category === "OBC") {
    cutoff = 55;
}
else if (category === "SC" || category === "ST") {
    cutoff = 50;
}
else if (category !== "General") {
    console.log("Invalid reservation category");
}

if (category === "General" || category === "OBC" ||
    category === "SC" || category === "ST") {

    if (availableSeats <= 0) {
        console.log("Admission Rejected: No seats available");
    }
    else if (percentage12th < 50) {
        console.log("Admission Rejected: 12th percentage is below 50%");
    }
    else if (entranceScore < cutoff) {
        console.log("Admission Rejected: Entrance score is below cutoff");
    }
    else {
        console.log("Admission Approved");
        console.log("Category: " + category);
    }
}
