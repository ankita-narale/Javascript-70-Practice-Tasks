let isLoggedIn=true;
let productAvailable=true;
let addressVerified=true;

if(isLoggedIn && productAvailable && addressVerified){
    console.log("Ordered Placed Successfully");
}
else{
    if(!isLoggedIn){
        console.log("Please lohin First");
    }
    if(!productAvailable){
        console.log("Product is not Available");
    }
    if(!addressVerified){
        console.log("please verify your delivery address");
    }
}