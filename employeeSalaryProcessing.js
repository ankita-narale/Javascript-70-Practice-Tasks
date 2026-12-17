
let employees = [
    { id: 101, basic: 20000 },
    { id: 102, basic: 30000 },
    { id: 103, basic: 25000 },
    { id: 0, basic: 0 }
];

let i = 0;

while (i < employees.length) {

    let employeeId = employees[i].id;
    let basicSalary = employees[i].basic;

    if (employeeId === 0) {
        console.log("Salary Processing Stopped");
        break;
    }

    let hra = basicSalary * 0.20;
    let da = basicSalary * 0.10;

    let grossSalary = basicSalary + hra + da;

    let deduction = grossSalary * 0.05;

    let netSalary = grossSalary - deduction;

    console.log("Employee ID: " + employeeId);
    console.log("Gross Salary: Rs." + grossSalary);
    console.log("Deduction: Rs." + deduction);
    console.log("Net Salary: Rs." + netSalary);

    console.log("-------------------");

    i++;
}
