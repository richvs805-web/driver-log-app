// Load saved logs on startup
document.addEventListener("DOMContentLoaded", loadLogs);

document.getElementById("logForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const trip = document.getElementById("trip").value;
    const km = document.getElementById("km").value;
    const time = document.getElementById("time").value;
    const date = new Date().toLocaleString();

    const entry = { trip, km, time, date };

    // Save to local storage
    let logs = JSON.parse(localStorage.getItem("driverLogs")) || [];
    logs.push(entry);
    localStorage.setItem("driverLogs", JSON.stringify(logs));

    // Update display
    addEntryToPage(entry);

    // Clear form
    document.getElementById("logForm").reset();
});

function loadLogs() {
    let logs = JSON.parse(localStorage.getItem("driverLogs")) || [];
    logs.forEach(addEntryToPage);
}

function addEntryToPage(entry) {
    const logList = document.getElementById("logList");

    const div = document.createElement("div");
    div.className = "log-entry";
    div.innerHTML = `
        <strong>${entry.date}</strong><br>
        Trip: ${entry.trip}<br>
        Kilometers: ${entry.km}<br>
        Time Spent: ${entry.time}
    `;

    logList.prepend(div);
}
