
let dispatchRequests = [
    { product: "Laptop", stock: true },
    { product: "Mobile", stock: false },
    { product: "Keyboard", stock: true },
    { product: "Mouse", stock: true },
    { product: "Monitor", stock: false },
    { product: "Printer", stock: true }
];

let dailyCapacity = 3;
let dispatched = 0;

for (let i = 0; i < dispatchRequests.length; i++) {

    if (dispatched === dailyCapacity) {
        console.log("Daily Dispatch Capacity Reached!");
        break;
    }

    if (dispatchRequests[i].stock === false) {
        console.log(dispatchRequests[i].product + ": Stock Unavailable");
        continue;
    }

    console.log(dispatchRequests[i].product + ": Dispatched Successfully");

    dispatched++;
}

console.log("Total Dispatched: " + dispatched);
