
let orders = [
    { id: 101, priority: "Normal", available: true },
    { id: 102, priority: "Emergency", available: true },
    { id: 103, priority: "Express", available: false },
    { id: 104, priority: "Express", available: true },
    { id: 105, priority: "Normal", available: true },
    { id: 106, priority: "Emergency", available: true }
];

let priorityOrder = {
    Emergency: 1,
    Express: 2,
    Normal: 3
};

// Sort orders by priority
orders.sort(function(a, b) {
    return priorityOrder[a.priority] - priorityOrder[b.priority];
});

let capacity = 4;
let processed = 0;

for (let i = 0; i < orders.length; i++) {

    if (processed === capacity) {
        console.log("Warehouse Capacity Exhausted!");
        break;
    }

    if (orders[i].available === false) {
        console.log("Order " + orders[i].id + " Skipped: Stock Unavailable");
        continue;
    }

    console.log("Order " + orders[i].id +
        " Processed: " + orders[i].priority);

    processed++;
}

console.log("Total Orders Processed: " + processed);
