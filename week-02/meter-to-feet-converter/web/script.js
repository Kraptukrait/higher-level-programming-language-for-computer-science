const FACTOR = 3.2808;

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

function convertMetersToFeet() {
    const raw = document.getElementById("metersInput").value.trim();
    const meters = parseFloat(raw);
    const msg = document.getElementById("message");
    const visual = document.getElementById("visualBox");
    const output = document.getElementById("output");

    visual.innerHTML = "";

    if (raw === "" || Number.isNaN(meters)) {
        msg.style.color = "#b00";
        msg.textContent = "Please enter a valid number in meters.";
        visual.textContent = "Invalid input.";
        output.textContent = "Error: expected a numeric meter value.";
        return;
    }

    const feet = meters * FACTOR;

    msg.style.color = "#2d6a4f";
    msg.textContent = `Fixed factor from C++ source: 1 m = ${FACTOR} ft.`;

    visual.appendChild(makeBox("m", meters));
    visual.appendChild(makeOp("×"));
    visual.appendChild(makeBox("factor", FACTOR, "box-factor"));
    visual.appendChild(makeOp("="));
    visual.appendChild(makeBox("ft", feet, "box-result"));

    output.textContent = `The length in feet is: ${feet}`;
}

document.getElementById("convertBtn").addEventListener("click", convertMetersToFeet);

document.getElementById("demoBtn").addEventListener("click", () => {
    const samples = [1, 5, 10, 100];
    const current = parseFloat(document.getElementById("metersInput").value);
    const idx = samples.indexOf(current);
    const next = samples[(idx + 1) % samples.length];
    document.getElementById("metersInput").value = String(next);
    convertMetersToFeet();
});

document.getElementById("resetBtn").addEventListener("click", () => {
    document.getElementById("metersInput").value = "10";
    convertMetersToFeet();
});

convertMetersToFeet();