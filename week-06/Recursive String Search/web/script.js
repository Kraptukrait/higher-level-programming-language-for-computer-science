let steps = [];
let stepIndex = 0;

function buildSteps(text, pattern) {
    const list = [];

    function search(textPos, textSearchPos, patternSearchPos) {
        list.push({
            text,
            pattern,
            textPos,
            textSearchPos,
            patternSearchPos,
            status: "call"
        });

        if (patternSearchPos === pattern.length) {
            list.at(-1).status = "found";
            return textPos;
        }
        if (textPos + pattern.length > text.length) {
            list.at(-1).status = "not-found";
            return -1;
        }
        if (text[textSearchPos] === pattern[patternSearchPos]) {
            list.at(-1).status = "match";
            return search(textPos, textSearchPos + 1, patternSearchPos + 1);
        }
        list.at(-1).status = "mismatch";
        return search(textPos + 1, textPos + 1, 0);
    }

    const result = search(0, 0, 0);
    return { list, result };
}

function formatStepTrace(step) {
    const sep = "=".repeat(60);
    const pad = " ".repeat(step.textPos);
    const caretPad = " ".repeat(step.textPos + step.patternSearchPos);
    return [
        "",
        sep,
        "search_string_recursive(",
        `    text: "${step.text}",`,
        `    pattern: "${step.pattern}",`,
        `    text_pos: ${step.textPos},`,
        `    text_search_pos: ${step.textSearchPos},`,
        `    pattern_search_pos: ${step.patternSearchPos})`,
        step.text,
        `${pad}${step.pattern}  (pattern from text_pos ${step.textPos})`,
        `${caretPad}^  (comparing here)`
    ].join("\n");
}

function renderStep(upToIndex, finalResult) {
    const visualBox = document.getElementById("visualBox");
    const output = document.getElementById("output");
    const message = document.getElementById("message");

    if (steps.length === 0) {
        visualBox.textContent = "Ready.";
        output.textContent = "Ready.";
        message.textContent = "";
        return;
    }

    const current = steps[upToIndex];
    visualBox.innerHTML = "";

    const idxRow = document.createElement("div");
    idxRow.className = "row";
    for (let i = 0; i < current.text.length; i++) {
        const c = document.createElement("div");
        c.className = "cell cell-empty";
        c.textContent = i;
        idxRow.appendChild(c);
    }
    visualBox.appendChild(idxRow);

    const textRow = document.createElement("div");
    textRow.className = "row";
    for (let i = 0; i < current.text.length; i++) {
        const c = document.createElement("div");
        c.className = "cell";
        if (i === current.textSearchPos && current.patternSearchPos < current.pattern.length) {
            c.classList.add("cell-current");
        } else if (i >= current.textPos && i < current.textSearchPos) {
            c.classList.add("cell-match");
        }
        c.textContent = current.text[i];
        textRow.appendChild(c);
    }
    visualBox.appendChild(textRow);

    const patRow = document.createElement("div");
    patRow.className = "row";
    for (let i = 0; i < current.textPos; i++) {
        const spacer = document.createElement("div");
        spacer.className = "cell cell-empty";
        patRow.appendChild(spacer);
    }
    for (let j = 0; j < current.pattern.length; j++) {
        const c = document.createElement("div");
        c.className = "cell";
        if (j === current.patternSearchPos) {
            c.classList.add("cell-current");
        } else if (j < current.patternSearchPos) {
            c.classList.add("cell-match");
        }
        c.textContent = current.pattern[j];
        patRow.appendChild(c);
    }
    visualBox.appendChild(patRow);

    const traceText = steps.slice(0, upToIndex + 1).map(formatStepTrace).join("\n");
    const isLast = upToIndex === steps.length - 1;
    const summary = isLast
        ? (finalResult === -1
            ? `\nResult: '${current.pattern}' is NOT contained in '${current.text}'.`
            : `\nResult: '${current.pattern}' found starting at index ${finalResult}.`)
        : `\nStep ${upToIndex + 1} of ${steps.length} — click "Next Step" to continue.`;

    output.textContent = (traceText + summary).trim();
    message.style.color = isLast ? (finalResult === -1 ? "#b00" : "#2d6a4f") : "#222";
    message.textContent = isLast
        ? (finalResult === -1 ? "Not found (-1)." : `Found at index ${finalResult}.`)
        : `Step ${upToIndex + 1} / ${steps.length}`;
}

function startSearch(showAll) {
    const text = document.getElementById("textInput").value;
    const pattern = document.getElementById("patternInput").value;
    const built = buildSteps(text, pattern);
    steps = built.list;
    stepIndex = showAll ? steps.length - 1 : 0;
    renderStep(stepIndex, built.result);
}

document.getElementById("searchBtn").addEventListener("click", () => startSearch(true));

document.getElementById("stepBtn").addEventListener("click", () => {
    const text = document.getElementById("textInput").value;
    const pattern = document.getElementById("patternInput").value;
    if (steps.length === 0) {
        startSearch(false);
        return;
    }
    if (stepIndex < steps.length - 1) {
        stepIndex++;
        const built = buildSteps(text, pattern);
        renderStep(stepIndex, built.result);
    }
});

document.getElementById("resetBtn").addEventListener("click", () => {
    steps = [];
    stepIndex = 0;
    renderStep(0, -1);
});

startSearch(true);
