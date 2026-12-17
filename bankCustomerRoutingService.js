
let serviceCode = 103;
let accountType = "Savings";

let serviceName = "";

switch (serviceCode) {

    case 101:
        serviceName = "Account Opening Desk";
        break;

    case 102:
        serviceName = "Cash Withdrawal Desk";
        break;

    case 103:
        serviceName = "Loan Enquiry Desk";
        break;

    case 104:
        serviceName = "Account Statement Desk";
        break;

    default:
        console.log("Invalid Service Code");
}

if (serviceName !== "") {

    switch (accountType) {

        case "Savings":
            console.log("Account Type: Savings");
            console.log("Priority: Normal");
            break;

        case "Current":
            console.log("Account Type: Current");
            console.log("Priority: Business Customer");
            break;

        case "Salary":
            console.log("Account Type: Salary");
            console.log("Priority: Normal");
            break;

        default:
            console.log("Invalid Account Type");
    }

    if (accountType === "Savings" ||
        accountType === "Current" ||
        accountType === "Salary") {

        console.log("Redirect To: " + serviceName);
    }
}
