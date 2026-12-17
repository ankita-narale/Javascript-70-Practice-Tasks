 
let stock = 20;

let sales = [5, 7, 4, 6, 3];

let i = 0;

while (stock > 0 && i < sales.length) {

    let quantity = sales[i];

    if (quantity <= 0) {
        console.log("Invalid Sale Quantity");
    }
    else if (quantity > stock) {
        console.log("Insufficient Stock");
        break;
    }
    else {
        stock = stock - quantity;

        console.log("Sold: " + quantity);
        console.log("Remaining Stock: " + stock);
    }

    i++;

    if (stock === 0) {
        console.log("Out of Stock! Sales Stopped");
        break;
    }
}
