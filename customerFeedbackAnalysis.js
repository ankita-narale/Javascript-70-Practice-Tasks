
let ratings = [5, 4, 2, 3, 1, 5, 0];

let positive = 0;
let neutral = 0;
let negative = 0;

let i = 0;
let rating;

do {

    rating = ratings[i];
    i++;

    if (rating === 0) {
        break;
    }

    if (rating < 1 || rating > 5) {
        console.log("Invalid Rating");
    }
    else if (rating >= 4) {
        positive++;
    }
    else if (rating === 3) {
        neutral++;
    }
    else {
        negative++;
    }

} while (i < ratings.length);

console.log("Positive Ratings: " + positive);
console.log("Neutral Ratings: " + neutral);
console.log("Negative Ratings: " + negative);
