
let role = "Manager";
let operation = "Delete Employee";

console.log("User Role: " + role);

switch (role) {

    case "Admin":
        console.log("Access Granted");
        console.log("Can Add Employee");
        console.log("Can Update Employee");
        console.log("Can Delete Employee");
        console.log("Can View Reports");
        break;

    case "Manager":
        console.log("Access Granted");

        if (operation === "Delete Employee") {
            console.log("Access Denied: Admin Permission Required");
        }
        else {
            console.log("Operation Allowed: " + operation);
        }

        console.log("Can Assign Tasks");
        console.log("Can View Team Reports");
        break;

    case "Employee":
        console.log("Access Granted");

        if (operation === "View Profile") {
            console.log("Operation Allowed");
        }
        else {
            console.log("Access Denied: Restricted Operation");
        }

        console.log("Can View Own Tasks");
        break;

    default:
        console.log("Invalid User Role");
}
