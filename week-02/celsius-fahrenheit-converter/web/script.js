const SCALE = 1.8;
const OFFSET = 32;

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

function convertCelsiusToFahrenheit() {
    const raw = document.getElementById("celsiusInput").value.trim();
    const celsius = parseFloat(raw);
    const msg = document.getElementById("message");
    const visual = document.getElementById("visualBox");
    const output = document.getElementById("output");

    visual.innerHTML = "";

    if (raw === "" || Number.isNaN(celsius)) {
        msg.style.color = "#b00";
        msg.textContent = "Please enter a valid temperature in °C.";
        visual.textContent = "Invalid input.";
        output.textContent = "Error: expected a numeric Celsius value.";
        return;
    }

    const fahrenheit = (celsius * SCALE) + OFFSET;

    msg.style.color = "#2d6a4f";
    msg.textContent = `Formula from C++ source: (${celsius} * 1.8) + 32 = ${fahrenheit}`;

    visual.appendChild(makeBox("°C", celsius));
    visual.appendChild(makeOp("×"));
    visual.appendChild(makeBox("factor", SCALE, "box-factor"));
    visual.appendChild(makeOp("+"));
    visual.appendChild(makeBox("offset", OFFSET, "box-factor"));
    visual.appendChild(makeOp("="));
    visual.appendChild(makeBox("°F", fahrenheit, "box-result"));

    output.textContent = `The temperature in Fahrenheit is: ${fahrenheit}`;
}

document.getElementById("convertBtn").addEventListener("click", convertCelsiusToFahrenheit);

document.getElementById("demoBtn").addEventListener("click", () => {
    const samples = [0, 20, 37, 100, -40];
    const current = parseFloat(document.getElementById("celsiusInput").value);
    const idx = samples.indexOf(current);
    const next = samples[(idx + 1) % samples.length];
    document.getElementById("celsiusInput").value = String(next);
    convertCelsiusToFahrenheit();
});

document.getElementById("resetBtn").addEventListener("click", () => {
    document.getElementById("celsiusInput").value = "20";
    convertCelsiusToFahrenheit();
});

convertCelsiusToFahrenheit();