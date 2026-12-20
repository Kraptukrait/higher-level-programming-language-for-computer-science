function formatTime(hour, minute) {
    const mm = String(minute).padStart(2, "0");
    return `${hour}:${mm}`;
}

function buildSchedule(startHour, startMinute, interval) {
    let hour = startHour;
    let minute = startMinute;
    const rows = [];
    const consoleLines = [`The first bus departs at ${startHour}:${startMinute} o'clock.`];

    while (hour < 24) {
        const times = [];
        for (; minute <= 59; minute += interval) {
            times.push({ hour, minute });
        }

        if (times.length > 0) {
            rows.push({ hour, times });
            consoleLines.push(times.map((t) => `${t.hour}:${t.minute}`).join(" "));
        }

        hour += Math.floor(minute / 60);
        minute = minute % 60;
    }

    return { rows, consoleLines };
}

function renderVisual(rows) {
    const box = document.getElementById("visualBox");
    box.innerHTML = "";

    if (rows.length === 0) {
        box.textContent = "No departures before 24:00.";
        return;
    }

    for (const row of rows) {
        const line = document.createElement("div");
        line.className = "hour-row";

        const label = document.createElement("span");
        label.className = "hour-label";
        label.textContent = `${String(row.hour).padStart(2, "0")}:xx`;
        line.appendChild(label);

        for (const t of row.times) {
            const chip = document.createElement("span");
            chip.className = "time-chip";
            chip.textContent = formatTime(t.hour, t.minute);
            line.appendChild(chip);
        }

        box.appendChild(line);
    }
}

function runSchedule() {
    const hour = parseInt(document.getElementById("hourInput").value, 10);
    const minute = parseInt(document.getElementById("minuteInput").value, 10);
    const interval = parseInt(document.getElementById("intervalInput").value, 10);
    const msg = document.getElementById("message");

    if (Number.isNaN(hour) || hour < 0 || hour > 23) {
        msg.textContent = "Hour must be between 0 and 23.";
        return;
    }
    if (Number.isNaN(minute) || minute < 0 || minute > 59) {
        msg.textContent = "Minute must be between 0 and 59.";
        return;
    }
    if (Number.isNaN(interval) || interval <= 0 || interval > 180) {
        msg.textContent = "Interval must be between 1 and 180 minutes.";
        return;
    }

    msg.textContent = "";
    const { rows, consoleLines } = buildSchedule(hour, minute, interval);
    renderVisual(rows);
    document.getElementById("output").textContent = consoleLines.join("\n");
}

document.getElementById("generateBtn").addEventListener("click", runSchedule);

document.getElementById("resetBtn").addEventListener("click", () => {
    document.getElementById("hourInput").value = "6";
    document.getElementById("minuteInput").value = "15";
    document.getElementById("intervalInput").value = "20";
    runSchedule();
});

runSchedule();
