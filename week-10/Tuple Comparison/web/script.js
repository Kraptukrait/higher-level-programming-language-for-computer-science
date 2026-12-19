let logs = [];

function compareTuples(p1, p2) {
    if (p1.first < p2.first) {
        if (p1.second < p2.second) {
            return -1;
        }
    } else if (p1.first > p2.first) {
        if (p1.second > p2.second) {
            return 1;
        }
    }
    return 0;
}

function syncInputTypes() {
    const mode = document.getElementById("typeSelect").value;
    const p1First = document.getElementById("p1First");
    const p2First = document.getElementById("p2First");

    if (mode === "int-int") {
        p1First.type = "number";
        p2First.type = "number";
    } else {
        p1First.type = "text";
        p2First.type = "text";
    }
}

function formatTuple(t, mode) {
    const f = mode === "string-int" ? `"${t.first}"` : t.first;
    return `(${f}, ${t.second})`;
}

function renderVisual(p1, p2, result, mode) {
    const box = document.getElementById("visualBox");
    box.innerHTML = "";

    const c1 = document.createElement("div");
    c1.className = "card";
    c1.textContent = `p1 = ${formatTuple(p1, mode)}`;

    const badge = document.createElement("div");
    badge.className = "result-badge";
    const symbol = result === -1 ? "<" : result === 1 ? ">" : "0 (incomparable)";
    badge.textContent = `${symbol}   [return ${result}]`;

    const c2 = document.createElement("div");
    c2.className = "card";
    c2.textContent = `p2 = ${formatTuple(p2, mode)}`;

    box.appendChild(c1);
    box.appendChild(badge);
    box.appendChild(c2);
}

function runComparison(p1, p2, mode) {
    const result = compareTuples(p1, p2);
    renderVisual(p1, p2, result, mode);
    logs.push(`compare<${mode.replace("-", ", ")}>(${formatTuple(p1, mode)}, ${formatTuple(p2, mode)}) -> ${result}`);
    document.getElementById("output").textContent = logs.join("\n");
}

function readAndCompare() {
    const mode = document.getElementById("typeSelect").value;
    const msg = document.getElementById("message");

    const f1Raw = document.getElementById("p1First").value.trim();
    const f2Raw = document.getElementById("p2First").value.trim();
    const s1 = parseInt(document.getElementById("p1Second").value, 10);
    const s2 = parseInt(document.getElementById("p2Second").value, 10);

    if (f1Raw === "" || f2Raw === "" || Number.isNaN(s1) || Number.isNaN(s2)) {
        msg.textContent = "Please fill in both components for p1 and p2.";
        return;
    }

    let f1 = f1Raw;
    let f2 = f2Raw;

    if (mode === "int-int") {
        f1 = parseInt(f1Raw, 10);
        f2 = parseInt(f2Raw, 10);
        if (Number.isNaN(f1) || Number.isNaN(f2)) {
            msg.textContent = "First components must be valid integers for Tuple<int, int>.";
            return;
        }
    }

    msg.textContent = "";
    runComparison({ first: f1, second: s1 }, { first: f2, second: s2 }, mode);
}

document.getElementById("typeSelect").addEventListener("change", syncInputTypes);
document.getElementById("compareBtn").addEventListener("click", readAndCompare);

document.getElementById("demoBtn").addEventListener("click", () => {
    logs = [];
    document.getElementById("message").textContent = "Loaded demo cases from tuple_main.cpp.";
    document.getElementById("typeSelect").value = "string-int";
    syncInputTypes();
    runComparison({ first: "Hansi", second: 8 }, { first: "Willi", second: 77 }, "string-int");

    document.getElementById("typeSelect").value = "int-int";
    syncInputTypes();
    runComparison({ first: 3, second: 4 }, { first: 1, second: 2 }, "int-int");
    runComparison({ first: 9, second: 1 }, { first: 3, second: 5 }, "int-int");
});

document.getElementById("clearBtn").addEventListener("click", () => {
    logs = [];
    document.getElementById("message").textContent = "";
    document.getElementById("output").textContent = "Ready.";
    document.getElementById("visualBox").textContent = "No comparison yet.";
});

syncInputTypes();
