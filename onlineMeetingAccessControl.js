
let meetingActive = true;
let userAuthorized = true;
let currentParticipants = 50;
let maximumParticipants = 50;

if (!meetingActive) {
    console.log("Access Denied: Meeting is not active");
}
else if (!userAuthorized) {
    console.log("Access Denied: User is not authorized");
}
else if (currentParticipants >= maximumParticipants) {
    console.log("Access Denied: Meeting is full");
}
else {
    console.log("Welcome! You joined the meeting");
}
