
let currentFloor = 0;

let requests = [5, 10, 3, 3, 15, 22, 0];

for (let i = 0; i < requests.length; i++) {

    let requestedFloor = requests[i];

    if (requestedFloor < 0 || requestedFloor > 20) {
        console.log("Invalid Floor: " + requestedFloor);
        continue;
    }

    if (requestedFloor > currentFloor) {
        console.log("Elevator Moving Up");
    }
    else if (requestedFloor < currentFloor) {
        console.log("Elevator Moving Down");
    }
    else {
        console.log("Elevator Already at Current Floor");
    }

    currentFloor = requestedFloor;

    console.log("Current Floor: " + currentFloor);
}
