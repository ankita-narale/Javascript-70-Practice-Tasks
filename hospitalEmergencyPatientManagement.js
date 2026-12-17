
let patients = [
    { name: "Amit", emergency: "Low", valid: true },
    { name: "Priya", emergency: "Critical", valid: true },
    { name: "Rahul", emergency: "High", valid: true },
    { name: "Sneha", emergency: "Medium", valid: false },
    { name: "Rohan", emergency: "Critical", valid: true },
    { name: "Neha", emergency: "Medium", valid: true }
];

let priority = {
    Critical: 1,
    High: 2,
    Medium: 3,
    Low: 4
};

// Arrange patients according to emergency level
patients.sort(function(a, b) {
    return priority[a.emergency] - priority[b.emergency];
});

let totalBeds = 3;
let occupiedBeds = 0;

for (let i = 0; i < patients.length; i++) {

    if (occupiedBeds === totalBeds) {
        console.log("All Hospital Beds Occupied!");
        break;
    }

    let patient = patients[i];

    if (patient.valid === false ||
        priority[patient.emergency] === undefined) {
        console.log(patient.name + ": Invalid Patient Record");
        continue;
    }

    occupiedBeds++;

    console.log("Patient Admitted: " + patient.name);
    console.log("Emergency Level: " + patient.emergency);
    console.log("Bed Number: " + occupiedBeds);
}

console.log("Total Beds: " + totalBeds);
console.log("Occupied Beds: " + occupiedBeds);
console.log("Available Beds: " + (totalBeds - occupiedBeds));


