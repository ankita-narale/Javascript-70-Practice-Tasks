
let employees = [
    { name: "Amit", onLeave: false },
    { name: "Rahul", onLeave: true },
    { name: "Priya", onLeave: false },
    { name: "Sneha", onLeave: false },
    { name: "Rohit", onLeave: false }
];

let tasks = [
    "Prepare Report",
    "Update Database",
    "Client Meeting",
    "Testing"
];

let taskIndex = 0;

for (let i = 0; i < employees.length; i++) {

    if (taskIndex === tasks.length) {
        console.log("All Tasks Assigned!");
        break;
    }

    if (employees[i].onLeave === true) {
        console.log(employees[i].name + " is on leave - Skipped");
        continue;
    }

    console.log("Employee: " + employees[i].name);
    console.log("Assigned Task: " + tasks[taskIndex]);

    taskIndex++;
}

if (taskIndex === tasks.length) {
    console.log("All Tasks Assigned Successfully!");
} else {
    console.log("Remaining Tasks: " + (tasks.length - taskIndex));
}
