
let category = "Chinese";
let item = "Noodles";

switch (category) {

    case "South Indian":
        switch (item) {
            case "Idli":
                console.log("Idli - Rs.40");
                break;

            case "Dosa":
                console.log("Dosa - Rs.60");
                break;

            default:
                console.log("Item not available");
        }
        break;

    case "North Indian":
        switch (item) {
            case "Paneer":
                console.log("Paneer - Rs.150");
                break;

            case "Roti":
                console.log("Roti - Rs.20");
                break;

            default:
                console.log("Item not available");
        }
        break;

    case "Chinese":
        switch (item) {
            case "Noodles":
                console.log("Noodles - Rs.120");
                break;

            case "Manchurian":
                console.log("Manchurian - Rs.140");
                break;

            default:
                console.log("Item not available");
        }
        break;

    default:
        console.log("Invalid Food Category");
}
