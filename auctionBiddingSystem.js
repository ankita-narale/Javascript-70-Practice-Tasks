
let bids = [
    { name: "Rahul", amount: 5000 },
    { name: "Amit", amount: 7000 },
    { name: "Priya", amount: 6000 },
    { name: "Sneha", amount: 9000 },
    { name: "Raj", amount: 8000 }
];

let highestBid = 0;
let highestBidder = "";

for (let i = 0; i < bids.length; i++) {

    let bidder = bids[i].name;
    let amount = bids[i].amount;

    if (amount <= 0) {
        console.log("Invalid Bid");
    }
    else if (amount > highestBid) {

        highestBid = amount;
        highestBidder = bidder;

        console.log(bidder + ": Bid Accepted");
    }
    else {
        console.log(bidder + ": Bid Rejected");
    }
}

if (highestBidder !== "") {
    console.log("Highest Bidder: " + highestBidder);
    console.log("Highest Bid: Rs." + highestBid);
}
else {
    console.log("No Valid Bids Received");
}
