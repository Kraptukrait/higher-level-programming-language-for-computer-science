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

function simulate() {
    const c1 = document.getElementById("digitOne").value;
    const c2 = document.getElementById("digitTwo").value;
    const msg = document.getElementById("message");
    const visual = document.getElementById("visualBox");
    const output = document.getElementById("output");

    visual.innerHTML = "";

    if (c1.length !== 1 || c2.length !== 1) {
        msg.style.color = "#b00";
        msg.textContent = "Please enter one character in each field.";
        visual.textContent = "Invalid input.";
        output.textContent = "Error: expected two single characters.";
        return;
    }

    if (c1 === "q" || c2 === "q") {
        msg.style.color = "#b00";
        msg.textContent = "Program exited with code 1.";
        visual.appendChild(makeBox("char 1", c1, "box-quit"));
        visual.appendChild(makeBox("char 2", c2, "box-quit"));
        output.textContent = "The program was terminated by entering 'q'.";
        return;
    }

    if (c1 < "0" || c1 > "9" || c2 < "0" || c2 > "9") {
        msg.style.color = "#b00";
        msg.textContent = "Only digits '0'-'9' or 'q' are allowed.";
        visual.textContent = "Invalid digit.";
        output.textContent = "Error: expected digits '0'-'9' or 'q'.";
        return;
    }

    const num1 = c1.charCodeAt(0) - "0".charCodeAt(0);
    const num2 = c2.charCodeAt(0) - "0".charCodeAt(0);
    const sum = num1 + num2;

    msg.style.color = "#2d6a4f";
    msg.textContent = "Program exited with code 0.";

    visual.appendChild(makeBox(`'${c1}' - '0'`, num1));
    visual.appendChild(makeOp("+"));
    visual.appendChild(makeBox(`'${c2}' - '0'`, num2));
    visual.appendChild(makeOp("="));
    visual.appendChild(makeBox("sum", sum, "box-result"));

    output.textContent = `${num1} + ${num2} = ${sum}`;
}

document.getElementById("calcBtn").addEventListener("click", simulate);

document.getElementById("quitDemoBtn").addEventListener("click", () => {
    document.getElementById("digitOne").value = "q";
    document.getElementById("digitTwo").value = "5";
    simulate();
});

document.getElementById("resetBtn").addEventListener("click", () => {
    document.getElementById("digitOne").value = "3";
    document.getElementById("digitTwo").value = "4";
    simulate();
});

simulate();