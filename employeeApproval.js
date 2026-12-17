let attendance=95;
let completedTasks=6;
let managerApproval="Approved";

if(attendance<90|| completedTasks<5){
    console.log("Request Rejected");
}
else if(managerApproval==="Approved")
{
    console.log("Work from Home Approved");
}
else if(managerApproval==="Pending"){
    console.log("Request Pending");
}
else{
    console.log("Request Rejected");
}
   