
let attendance = [];

for (let i = 1; i <= 30; i++) {
    attendance.push(70 + (i % 31));
}

// Add invalid attendance values
attendance[4] = -10;
attendance[9] = 110;

for (let i = 0; i < attendance.length; i++) {

    let percentage = attendance[i];
    let employeeID = i + 1;

    if (percentage < 0 || percentage > 100) {
        console.log("Employee " + employeeID + ": Invalid Data");
        continue;
    }

    if (percentage < 75) {
        console.log("Employee " + employeeID +
            ": Attendance Below 75% (" + percentage + "%)");
    }
}
