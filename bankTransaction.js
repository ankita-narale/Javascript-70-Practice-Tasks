let transactionAmount=30000;
let accountBalance=40000;
let transactionStatus="Success";

if(transactionAmount<=0 || accountBalance<0){
    console.log("Invalid transaction details");
}
else if(transactionStatus !== "Success"){
    console.log("Transaction Failed");
}
else if(transactionAmount>50000){
    console.log("Transaction Failed");
}
else if(transactionAmount>accountBalance){
    console.log("Insufficient Account Balance");
}
else{
    console.log("Transaction Successful");
}
