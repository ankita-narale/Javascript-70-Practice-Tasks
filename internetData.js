let dataUsage=85;

if(dataUsage<0 || dataUsage>100){
    console.log("Invalid Data Usage");
}
else if(dataUsage<=50){
    console.log("Normal Usage");
}
else if(dataUsage<=80){
    console.log("Warning: Data Usage is Increasing");
}
else if(dataUsage<100){
    console.log("Data  Almost Finished");
}
else{
    console.log("Data Exhausted");
}

