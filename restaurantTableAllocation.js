
let tables = Array(10).fill(false);

function bookTable(customer) {

    let tableIndex = tables.indexOf(false);

    if (tableIndex === -1) {
        console.log(customer + ": No Table Available");
        return;
    }

    tables[tableIndex] = true;

    console.log(customer + " booked Table " + (tableIndex + 1));
}

function checkout(tableNumber) {

    let index = tableNumber - 1;

    if (index < 0 || index >= tables.length || tables[index] === false) {
        console.log("Invalid or Already Available Table");
        return;
    }

    tables[index] = false;

    console.log("Table " + tableNumber + " Released");
}

// Customer bookings
for (let i = 1; i <= 10; i++) {
    bookTable("Customer " + i);
}

// Extra booking request
bookTable("Customer 11");

// Checkout
checkout(3);

// New booking after checkout
bookTable("Customer 11");

console.log("Final Table Status:");

for (let i = 0; i < tables.length; i++) {
    console.log("Table " + (i + 1) + ": " +
        (tables[i] ? "Occupied" : "Available"));
}
