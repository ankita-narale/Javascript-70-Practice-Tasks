
let loginResults = ["Fail", "Fail", "Success", "Fail", "Fail", "Fail", "Success"];

let failedAttempts = 0;
let i = 0;

while (i < loginResults.length) {

    let result = loginResults[i];

    if (result === "Fail") {
        failedAttempts++;

        console.log("Login Failed");

        if (failedAttempts === 3) {
            console.log("Account Locked!");
            break;
        }
    }
    else if (result === "Success") {
        failedAttempts = 0;
        console.log("Login Successful");
    }

    i++;
}
