function updateClock() {
    // 1. Get the current date object
    const now = new Date();

    // 2. Extract hours, minutes, and seconds
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // 3. Add leading zeros (so 5 seconds looks like "05")
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    // 4. Create the time string
    const timeString = `${hours}:${minutes}:${seconds}`;

    // 5. Update the DOM
    document.getElementById('clock-display').textContent = timeString;
}

// 6. Timing Event: Run the function every 1000ms (1 second)
setInterval(updateClock, 1000);

// Initialize immediately so the user doesn't see 00:00:00 for the first second
updateClock();