
let stockPrices = [120, 95, 85, 110, 160, 130, -1];

let buyTarget = 100;
let sellTarget = 150;

let i = 0;

while (i < stockPrices.length) {

    let price = stockPrices[i];

    if (price === -1) {
        console.log("Stock Monitoring Stopped");
        break;
    }

    if (price <= 0) {
        console.log("Invalid Stock Price");
    }
    else if (price < buyTarget) {
        console.log("Price: Rs." + price + " - BUY ALERT");
    }
    else if (price > sellTarget) {
        console.log("Price: Rs." + price + " - SELL ALERT");
    }
    else {
        console.log("Price: Rs." + price + " - HOLD");
    }

    i++;
}
