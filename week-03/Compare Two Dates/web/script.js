function makeStepCard(title, left, op, right, extraClass) {
    const card = document.createElement("div");
    card.className = "step-card" + (extraClass ? " " + extraClass : "");

    const titleEl = document.createElement("div");
    titleEl.className = "step-title";
    titleEl.textContent = title;

    const valEl = document.createElement("div");
    valEl.className = "step-values";
    valEl.textContent = `${left} ${op} ${right}`;

    card.appendChild(titleEl);
    card.appendChild(valEl);
    return card;
}

function compareDates() {
    const d1 = parseInt(document.getElementById("d1").value, 10);
    const m1 = parseInt(document.getElementById("m1").value, 10);
    const y1 = parseInt(document.getElementById("y1").value, 10);

    const d2 = parseInt(document.getElementById("d2").value, 10);
    const m2 = parseInt(document.getElementById("m2").value, 10);
    const y2 = parseInt(document.getElementById("y2").value, 10);

    const msg = document.getElementById("message");
    const visual = document.getElementById("visualBox");
    const output = document.getElementById("output");

    visual.innerHTML = "";

    if ([d1, m1, y1, d2, m2, y2].some(Number.isNaN)) {
        msg.style.color = "#b00";
        msg.textContent = "Please fill in valid integers for both dates.";
        visual.textContent = "Invalid input.";
        output.textContent = "Error: missing or invalid number.";
        return;
    }

    let resultText = "";
    const yearOp = y1 < y2 ? "<" : y1 > y2 ? ">" : "==";
    visual.appendChild(makeStepCard("1. Year", y1, yearOp, y2, y1 === y2 ? "step-equal" : "step-decided"));

    if (y1 < y2) {
        resultText = "The first date is before the second date.";
    } else if (y1 > y2) {
        resultText = "The second date is before the first date.";
    } else {
        const monthOp = m1 < m2 ? "<" : m1 > m2 ? ">" : "==";
        visual.appendChild(makeStepCard("2. Month", m1, monthOp, m2, m1 === m2 ? "step-equal" : "step-decided"));

        if (m1 < m2) {
            resultText = "The first date is before the second date.";
        } else if (m1 > m2) {
            resultText = "The second date is before the first date.";
        } else {
            const dayOp = d1 < d2 ? "<" : d1 > d2 ? ">" : "==";
            visual.appendChild(makeStepCard("3. Day", d1, dayOp, d2, d1 === d2 ? "step-equal" : "step-decided"));

            if (d1 < d2) {
                resultText = "The first date is before the second date.";
            } else if (d1 > d2) {
                resultText = "The second date is before the first date.";
            } else {
                resultText = "Both dates are equal.";
            }
        }
    }

    msg.style.color = "#2d6a4f";
    msg.textContent = resultText;
    output.textContent = resultText;
}

document.getElementById("compareBtn").addEventListener("click", compareDates);

document.getElementById("equalDemoBtn").addEventListener("click", () => {
    document.getElementById("d1").value = "12";
    document.getElementById("m1").value = "8";
    document.getElementById("y1").value = "2026";
    document.getElementById("d2").value = "12";
    document.getElementById("m2").value = "8";
    document.getElementById("y2").value = "2026";
    compareDates();
});

document.getElementById("resetBtn").addEventListener("click", () => {
    document.getElementById("d1").value = "15";
    document.getElementById("m1").value = "5";
    document.getElementById("y1").value = "2024";
    document.getElementById("d2").value = "20";
    document.getElementById("m2").value = "5";
    document.getElementById("y2").value = "2024";
    compareDates();
});

compareDates();