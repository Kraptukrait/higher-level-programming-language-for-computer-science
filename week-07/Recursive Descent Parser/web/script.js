let trace = [];

function logLine(text) {
    trace.push(text);
}

function expectChar(c, input, pos) {
    logLine("Test for character " + c);
    if (pos >= input.length) {
        logLine("Already at the end of the input string.");
        return false;
    }
    if (input.charAt(pos) === c) {
        logLine("Character " + c + " found.");
        return true;
    }
    logLine("Test for " + c + " failed. Saw " + input.charAt(pos) + " instead.");
    return false;
}

function matchChar(c, input, state) {
    logLine("Enter match() for character " + c);
    if (state.pos >= input.length) {
        logLine("Input string too short. Still expecting " + c + ". Leave match()");
        state.errorFound = true;
        return;
    }
    if (input.charAt(state.pos) !== c) {
        logLine("Error: at pos " + state.pos + ", expected " + c + " and saw " + input.charAt(state.pos) + ". Leave match()");
        state.errorFound = true;
        return;
    }
    state.pos++;
    logLine("Character " + c + " consumed. Leave match() for " + c);
}

function parseNumber(input, state) {
    logLine("Enter parse_number()");
    const digits = ["0","1","2","3","4","5","6","7","8","9"];
    let matched = false;
    for (const d of digits) {
        if (expectChar(d, input, state.pos)) {
            matchChar(d, input, state);
            matched = true;
            break;
        }
    }
    if (!matched) {
        state.errorFound = true;
    }
    logLine("Leave parse_number()");
}

function parseOperand(input, state) {
    logLine("Enter parse_operand()");
    if (expectChar("(", input, state.pos)) {
        logLine("Enter parse_operand(): '(' case");
        matchChar("(", input, state);
        if (!state.errorFound) {
            parseExpression(input, state);
        }
        if (!state.errorFound) {
            matchChar(")", input, state);
        }
        logLine("Leave parse_operand(): '(' case");
    } else {
        parseNumber(input, state);
    }
    logLine("Leave parse_operand()");
}

function parseTerm(input, state) {
    logLine("Enter parse_term()");
    parseOperand(input, state);

    while (!state.errorFound && (expectChar(">", input, state.pos) || expectChar("<", input, state.pos))) {
        if (expectChar(">", input, state.pos)) {
            logLine("Enter parse_term(): '>' case");
            matchChar(">", input, state);
            if (!state.errorFound) {
                parseOperand(input, state);
            }
            logLine("Leave parse_term(): '>' case");
        } else if (expectChar("<", input, state.pos)) {
            logLine("Enter parse_term(): '<' case");
            matchChar("<", input, state);
            if (!state.errorFound) {
                parseOperand(input, state);
            }
            logLine("Leave parse_term(): '<' case");
        }
    }
    logLine("Leave parse_term()");
}

function parseExpression(input, state) {
    logLine("Enter parse_expression()");
    parseTerm(input, state);

    while (!state.errorFound && (expectChar("U", input, state.pos) || expectChar("O", input, state.pos))) {
        if (expectChar("U", input, state.pos)) {
            logLine("Enter parse_expression(): 'U' case");
            matchChar("U", input, state);
            if (!state.errorFound) {
                parseTerm(input, state);
            }
            logLine("Leave parse_expression(): 'U' case");
        } else if (expectChar("O", input, state.pos)) {
            logLine("Enter parse_expression(): 'O' case");
            matchChar("O", input, state);
            if (!state.errorFound) {
                parseTerm(input, state);
            }
            logLine("Leave parse_expression(): 'O' case");
        }
    }
    logLine("Leave parse_expression()");
}

function parseTotalExpression(input, state) {
    logLine("Enter parse_total_expression()");
    parseExpression(input, state);
    if (!state.errorFound) {
        matchChar(".", input, state);
    }
    logLine("Leave parse_total_expression()");
}

function renderTokens(input, pos) {
    const box = document.getElementById("tokenBox");
    box.innerHTML = "";
    if (input.length === 0) {
        box.textContent = "Empty input.";
        return;
    }
    for (let i = 0; i < input.length; i++) {
        const el = document.createElement("span");
        el.className = "char-box";
        if (i < pos) el.classList.add("char-consumed");
        else if (i === pos) el.classList.add("char-current");
        el.textContent = `${i}:${input[i]}`;
        box.appendChild(el);
    }
}

function runParse(input) {
    trace = [];
    const state = { pos: 0, errorFound: false };

    parseTotalExpression(input, state);

    const msg = document.getElementById("message");
    let ok = true;
    if (state.errorFound) {
        logLine("Error! String could not be parsed successfully.");
        ok = false;
    }
    if (state.pos !== input.length) {
        logLine("Error! Remaining input characters.");
        ok = false;
    }

    msg.style.color = ok ? "#2d6a4f" : "#b00";
    msg.textContent = ok ? "Valid expression." : "Parse error.";

    renderTokens(input, state.pos);
    document.getElementById("output").textContent = trace.join("\n");
}

document.getElementById("parseBtn").addEventListener("click", () => {
    runParse(document.getElementById("inputString").value);
});

document.getElementById("demoBtn").addEventListener("click", () => {
    const samples = ["(1>2U3<4).", "5O6.", "(1>2."];
    const current = document.getElementById("inputString").value;
    const next = samples[(samples.indexOf(current) + 1) % samples.length];
    document.getElementById("inputString").value = next;
    runParse(next);
});

document.getElementById("clearBtn").addEventListener("click", () => {
    document.getElementById("inputString").value = "";
    document.getElementById("message").textContent = "";
    document.getElementById("tokenBox").textContent = "No input parsed yet.";
    document.getElementById("output").textContent = "Ready.";
});

runParse(document.getElementById("inputString").value);
