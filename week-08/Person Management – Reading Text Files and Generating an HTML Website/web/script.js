const DEMO_DATA = [
    "  Mustermann , Max , 01.05.1990  ",
    "Musterfrau, Erika, 12.11.1985",
    "Schmidt, Anna, 23.07.2001"
].join("\n");

const DEMO_TEMPLATE = [
    "<!DOCTYPE html>",
    "<html><body>",
    "<h2>Short List</h2>",
    "%",
    "<h2>Long List</h2>",
    "$",
    "</body></html>"
].join("\n");

function trimText(str) {
    return str.trim();
}

function parsePerson(line) {
    const parts = line.split(",");
    return {
        lastName: trimText(parts[0] || ""),
        firstName: trimText(parts[1] || ""),
        birthDate: trimText(parts[2] || "")
    };
}

function b(text) {
    return "<b>" + text + "</b>";
}

function br(text) {
    return text + "<br>";
}

function replaceAllChar(text, target, replacement) {
    return text.split(target).join(replacement);
}

function generateHtml() {
    const rawLines = document.getElementById("dataInput").value.split(/\r?\n/);
    const template = document.getElementById("templateInput").value;
    const msg = document.getElementById("message");

    let shortText = "";
    let longText = "";
    let count = 0;

    for (const line of rawLines) {
        if (trimText(line) === "") continue;
        const person = parsePerson(line);
        shortText += br(b(person.lastName) + ", " + person.firstName) + "\n";
        longText += br(b(person.firstName + " " + person.lastName) + ", " + person.birthDate) + "\n";
        count++;
    }

    if (count === 0) {
        msg.textContent = "Please enter at least one person line.";
        document.getElementById("previewBox").textContent = "Empty.";
        document.getElementById("sourceOutput").textContent = "";
        return;
    }

    msg.textContent = "Generated HTML for " + count + " person(s).";

    let output = template;
    output = replaceAllChar(output, "%", shortText.trimEnd());
    output = replaceAllChar(output, "$", longText.trimEnd());

    document.getElementById("previewBox").innerHTML = output;
    document.getElementById("sourceOutput").textContent = output;
}

function loadDemo() {
    document.getElementById("dataInput").value = DEMO_DATA;
    document.getElementById("templateInput").value = DEMO_TEMPLATE;
    document.getElementById("message").textContent = "Demo loaded.";
    generateHtml();
}

function clearAll() {
    document.getElementById("dataInput").value = "";
    document.getElementById("templateInput").value = "";
    document.getElementById("message").textContent = "";
    document.getElementById("previewBox").textContent = "Empty.";
    document.getElementById("sourceOutput").textContent = "";
}

document.getElementById("generateBtn").addEventListener("click", generateHtml);
document.getElementById("demoBtn").addEventListener("click", loadDemo);
document.getElementById("clearBtn").addEventListener("click", clearAll);

loadDemo();
