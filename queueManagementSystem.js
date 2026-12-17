
let queue = [
    { token: 101, emergency: false },
    { token: 102, emergency: true },
    { token: 103, emergency: false },
    { token: 104, emergency: true }
];

// Emergency customers get priority
queue.sort((a, b) => b.emergency - a.emergency);

while (queue.length > 0) {

    let customer = queue.shift();

    if (customer.emergency) {
        console.log("Emergency Priority: Token " + customer.token);
    }
    else {
        console.log("Normal Customer: Token " + customer.token);
    }
}

console.log("Queue is Empty");
