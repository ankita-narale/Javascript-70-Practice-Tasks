
let productIDs = [];

for (let i = 1; i <= 100; i++) {
    productIDs.push(1000 + i);
}

let searchID = 1050;
let found = false;

for (let i = 0; i < productIDs.length; i++) {

    if (productIDs[i] === searchID) {
        console.log("Product Found!");
        console.log("Product ID: " + searchID);
        console.log("Position: " + i);
        found = true;
        break;
    }
}

if (!found) {
    console.log("Product Not Found");
}
