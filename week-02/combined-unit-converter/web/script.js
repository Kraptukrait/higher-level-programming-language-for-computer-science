function computeConversion(value, choice) {
    const x = choice;
    const w1 = ((x - 2.0) * (x - 3.0)) / 2.0;
    const w2 = ((x - 1.0) * (x - 3.0)) / -1.0;
    const w3 = ((x - 1.0) * (x - 2.0)) / 2.0;

    const cToF = value * 1.8 + 32.0;
    const mToFt = value * 3.2808;
    const eurToUsd = value * 1.2957;

    const result = cToF * w1 + mToFt * w2 + eurToUsd * w3;

    return {
        weights: [
            { label: "1: C -> F", w: w1, formula: `${cToF.toFixed(4)} * ${w1}` },
            { label: "2: m -> ft", w: w2, formula: `${mToFt.toFixed(4)} * ${w2}` },
            { label: "3: EUR -> USD", w: w3, formula: `${eurToUsd.toFixed(4)} * ${w3}` }
        ],
        result
    };
}

function renderWeights(weights, choice) {
    const box = document.getElementById("visualBox");
    box.innerHTML = "";

    weights.forEach((item, idx) => {
        const card = document.createElement("div");
        card.className = "weight-card" + (idx + 1 === choice ? " weight-active" : "");

        const title = document.createElement("div");
        title.className = "weight-title";
        title.textContent = item.label;

        const val = document.createElement("div");
        val.className = "weight-val";
        val.textContent = `weight = ${item.w}`;

        card.appendChild(title);
        card.appendChild(val);
        box.appendChild(card);
    });
}

function runCalculation() {
    const value = parseFloat(document.getElementById("valueInput").value);
    const choice = parseInt(document.getElementById("modeSelect").value, 10);
    const msg = document.getElementById("message");

    if (Number.isNaN(value)) {
        msg.style.color = "#b00";
        msg.textContent = "Please enter a valid number.";
        return;
    }

    const { weights, result } = computeConversion(value, choice);
    renderWeights(weights, choice);

    const labels = {
        1: "1 - Celsius to Fahrenheit",
        2: "2 - Meters to Feet",
        3: "3 - Euros to US Dollars"
    };

    msg.style.color = "#2d6a4f";
    msg.textContent = `Active weight for choice ${choice}: 1`;

    document.getElementById("output").textContent = [
        `Input: ${value}`,
        `Selection: ${labels[choice]}`,
        `Terms: ${weights.map((w) => w.formula).join(" + ")}`,
        `Result: ${result}`
    ].join("\n");
}

document.getElementById("calcBtn").addEventListener("click", runCalculation);

document.getElementById("demoBtn").addEventListener("click", () => {
    const select = document.getElementById("modeSelect");
    const next = (parseInt(select.value, 10) % 3) + 1;
    select.value = String(next);
    runCalculation();
});

runCalculation();