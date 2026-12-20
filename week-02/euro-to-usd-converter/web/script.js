const RATE = 1.2957;

function makeBox(label, value, extraClass) {
    const box = document.createElement("div");
    box.className = "box" + (extraClass ? " " + extraClass : "");

    const sub = document.createElement("div");
    sub.className = "box-sub";
    sub.textContent = label;

    const val = document.createElement("div");
    val.className = "box-val";
    val.textContent = value;

    box.appendChild(sub);
    box.appendChild(val);
    return box;
}

function makeOp(text) {
    const op = document.createElement("span");
    op.className = "op";
    op.textContent = text;
    return op;
}

function convertEurToUsd() {
    const raw = document.getElementById("eurInput").value.trim();
    const amount = parseFloat(raw);
    const msg = document.getElementById("message");
    const visual = document.getElementById("visualBox");
    const output = document.getElementById("output");

    visual.innerHTML = "";

    if (raw === "" || Number.isNaN(amount)) {
        msg.style.color = "#b00";
        msg.textContent = "Please enter a valid number in EUR.";
        visual.textContent = "Invalid input.";
        output.textContent = "Error: expected a numeric EUR amount.";
        return;
    }

    const usd = amount * RATE;

    msg.style.color = "#2d6a4f";
    msg.textContent = `Fixed rate from C++ source: 1 EUR = ${RATE} USD.`;

    visual.appendChild(makeBox("EUR", amount));
    visual.appendChild(makeOp("×"));
    visual.appendChild(makeBox("rate", RATE, "box-rate"));
    visual.appendChild(makeOp("="));
    visual.appendChild(makeBox("USD", usd, "box-result"));

    output.textContent = `The amount of money in US Dollars is: ${usd}`;
}

document.getElementById("convertBtn").addEventListener("click", convertEurToUsd);

document.getElementById("demoBtn").addEventListener("click", () => {
    const samples = [10, 50, 250, 1000];
    const current = parseFloat(document.getElementById("eurInput").value);
    const idx = samples.indexOf(current);
    const next = samples[(idx + 1) % samples.length];
    document.getElementById("eurInput").value = String(next);
    convertEurToUsd();
});

document.getElementById("resetBtn").addEventListener("click", () => {
    document.getElementById("eurInput").value = "100";
    convertEurToUsd();
});

convertEurToUsd();