
let symptoms = "Heart";
let emergencyLevel = "High";

let department = "";

switch (symptoms) {

    case "Heart":
        department = "Cardiology";
        break;

    case "Bone":
        department = "Orthopedics";
        break;

    case "Fever":
        department = "General Medicine";
        break;

    default:
        console.log("Invalid Symptoms Category");
}

if (department !== "") {

    if (emergencyLevel === "High") {
        console.log("Emergency Priority");
        console.log("Send Patient to: " + department);
    }
    else if (emergencyLevel === "Medium") {
        console.log("Medium Priority");
        console.log("Send Patient to: " + department);
    }
    else if (emergencyLevel === "Low") {
        console.log("Normal Priority");
        console.log("Send Patient to: " + department);
    }
    else {
        console.log("Invalid Emergency Level");
    }
}
