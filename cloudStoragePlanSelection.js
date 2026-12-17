
let plan = "Professional";
let usedStorage = 150;
let fileSize = 30;

let storageLimit = 0;

switch (plan) {

    case "Free":
        storageLimit = 5;
        break;

    case "Basic":
        storageLimit = 50;
        break;

    case "Professional":
        storageLimit = 200;
        break;

    case "Enterprise":
        storageLimit = 1000;
        break;

    default:
        console.log("Invalid Storage Plan");
}

if (storageLimit > 0) {

    if (usedStorage < 0 || fileSize <= 0) {
        console.log("Invalid Storage Details");
    }
    else if (usedStorage + fileSize <= storageLimit) {
        console.log("File Upload Allowed");
        console.log("Remaining Storage: " +
            (storageLimit - usedStorage - fileSize) + " GB");
    }
    else {
        console.log("Upload Failed: Storage Limit Exceeded");
    }
}
