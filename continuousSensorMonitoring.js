
let temperatures = [35, 45, 60, 85, 105, 40];

let i = 0;

while (i < temperatures.length) {

    let temperature = temperatures[i];

    console.log("Temperature: " + temperature + "°C");

    if (temperature > 100) {
        console.log("EMERGENCY! Temperature Exceeded 100°C");
        break;
    }

    i++;
}
