// Countdown Timer using setInterval + setTimeout (Browser Version)

// Step 1: Ask user for countdown time
let time = parseInt(prompt("Enter number of seconds for countdown: "), 10);

// Step 2: Start the countdown
console.log("Countdown Started...");

// Start interval timer
const timer = setInterval(() => {
    console.log("Time left:", time, "seconds");
    time--;

    if (time < 0) {
        clearInterval(timer);
        console.log("Countdown Complete!");
    }
}, 1000);

// Step 3: Detect if user presses 's' to stop the countdown
// We delay key-checking using setTimeout (to satisfy assignment requirement)

setTimeout(() => {
    document.addEventListener("keydown", (event) => {
        if (event.key === "s") {
            clearInterval(timer);
            console.log("Countdown Stopped by User!");
        }
    });
}, 500);  // delayed to simulate async behavior
