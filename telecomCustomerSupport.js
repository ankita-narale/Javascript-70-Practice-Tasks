let complaintCategory = "Internet";

let supportTeam = "";
let priority = "";

switch (complaintCategory) {

    case "Internet":
        supportTeam = "Internet Support Team";
        priority = "High";
        break;

    case "Network":
        supportTeam = "Network Support Team";
        priority = "High";
        break;

    case "Billing":
        supportTeam = "Billing Support Team";
        priority = "Medium";
        break;

    case "SIM":
        supportTeam = "SIM Support Team";
        priority = "Low";
        break;

    default:
        console.log("Invalid Complaint Category");
}

if (supportTeam !== "") {
    console.log("Complaint Category: " + complaintCategory);
    console.log("Assigned Team: " + supportTeam);
    console.log("Priority: " + priority);
}
