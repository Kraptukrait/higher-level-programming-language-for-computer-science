function readValues() {
    const inputs = document.querySelectorAll(".val-input");
    const msg = document.getElementById("message");
    const values = [];

    for (let i = 0; i < inputs.length; i++) {
        const num = parseInt(inputs[i].value, 10);
        if (Number.isNaN(num) || num < 1 || num > 9) {
            msg.textContent = `Column ${i + 1}: enter a number between 1 and 9.`;
            return null;
        }
        values.push(num);
    }

    msg.textContent = "";
    return values;
}

function buildConsoleChart(columns) {
    const lines = [];

    for (let i = 9; i > 0; i--) {
        let row = String(i);
        for (let j = 0; j < 5; j++) {
            if (columns[j] === i) {
                row += "*";
            } else if (columns[j] < i) {
                row += ".";
            } else {
                row += "+";
            }
        }
        lines.push(row);
    }

    lines.push(" 12345");
    return lines.join("\n");
}

function renderVisualChart(columns) {
    const box = document.getElementById("visualBox");
    box.innerHTML = "";

    for (let j = 0; j < columns.length; j++) {
        const col = document.createElement("div");
        col.className = "bar-col";

        const valLabel = document.createElement("div");
        valLabel.className = "bar-value";
        valLabel.textContent = columns[j];

        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = (columns[j] * 18) + "px";

        const idxLabel = document.createElement("div");
        idxLabel.className = "bar-label";
        idxLabel.textContent = j + 1;

        col.appendChild(valLabel);
        col.appendChild(bar);
        col.appendChild(idxLabel);
        box.appendChild(col);
    }
}

function drawChart() {
    const columns = readValues();
    if (!columns) return;

    renderVisualChart(columns);
    document.getElementById("output").textContent = buildConsoleChart(columns);
}

document.getElementById("renderBtn").addEventListener("click", drawChart);

document.getElementById("randomBtn").addEventListener("click", () => {
    const inputs = document.querySelectorAll(".val-input");
    inputs.forEach((input) => {
        input.value = Math.floor(Math.random() * 9) + 1;
    });
    drawChart();
});

drawChart();
