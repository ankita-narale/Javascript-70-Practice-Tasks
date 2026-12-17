
let marks = [];

for (let i = 1; i <= 50; i++) {
    marks.push(60 + (i % 41));
}

// Add invalid marks
marks[4] = -5;
marks[9] = 110;

let found = false;

for (let i = 0; i < marks.length; i++) {

    let studentMarks = marks[i];

    if (studentMarks < 0 || studentMarks > 100) {
        console.log("Student " + (i + 1) + ": Invalid Marks");
        continue;
    }

    if (studentMarks > 95) {
        console.log("First Student Scoring Above 95");
        console.log("Student ID: " + (i + 1));
        console.log("Marks: " + studentMarks);

        found = true;
        break;
    }
}

if (found === false) {
    console.log("No Student Scored Above 95");
}
