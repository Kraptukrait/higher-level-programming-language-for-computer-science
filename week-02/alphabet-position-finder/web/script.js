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

function calculatePosition() {
    const raw = document.getElementById("letterInput").value;
    const msg = document.getElementById("message");
    const visual = document.getElementById("visualBox");
    const output = document.getElementById("output");

    visual.innerHTML = "";

    if (raw.length !== 1 || raw < "a" || raw > "z") {
        msg.style.color = "#b00";
        msg.textContent = "Please enter a lowercase letter from 'a' to 'z' (ASCII 97-122).";
        visual.textContent = "Invalid input.";
        output.textContent = "Error: expected lowercase letter 'a'-'z'.";
        return;
    }

    const ascii = raw.charCodeAt(0);
    const position = ascii - 96;

    msg.style.color = "#2d6a4f";
    msg.textContent = `ASCII('${raw}') = ${ascii}`;

    visual.appendChild(makeBox(`'${raw}'`, ascii));
    visual.appendChild(makeOp("-"));
    visual.appendChild(makeBox("offset", 96));
    visual.appendChild(makeOp("="));
    visual.appendChild(makeBox("position", position, "box-result"));

    output.textContent = `The letter ${raw} has position ${position} in the alphabet.`;
}

document.getElementById("calcBtn").addEventListener("click", calculatePosition);

document.getElementById("randomBtn").addEventListener("click", () => {
    const code = 97 + Math.floor(Math.random() * 26);
    document.getElementById("letterInput").value = String.fromCharCode(code);
    calculatePosition();
});

calculatePosition();