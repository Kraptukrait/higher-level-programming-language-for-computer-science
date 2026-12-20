const NOTES = {
    "INF-01.02": "A workspace in VS Code groups multiple projects into a single view.",
    "INF-01.03": "using namespace std; avoids repeating std:: before standard I/O identifiers.",
    "INF-01.04": "system(\"PAUSE\") is Windows-only; return 0 signals normal termination without errors.",
    "INF-01.05": "main() is required as the entry point; an empty body compiles but performs no actions.",
    "INF-01.06": "Statements can span multiple lines until the semicolon; line breaks do not affect compilation.",
    "INF-01.07": "The semicolon (;) terminates a statement and separates it from the next command.",
    "INF-01.08": "Multiple statements can appear on one line when separated by semicolons.",
    "INF-01.09": "Curly braces ({ }) open and close code blocks and define scope in C++.",
    "INF-01.10": "Indentation improves readability only and is ignored by the compiler."
};

let includePause = false;

function renderNote() {
    const key = document.getElementById("taskSelect").value;
    document.getElementById("noteBox").textContent = `${key}: ${NOTES[key]}`;
}

function runProgram() {
    const lines = [
        "Hallo Welt!",
        ""
    ];

    if (includePause) {
        lines.push("Press any key to continue . . . (simulated Windows PAUSE)");
    }

    lines.push("[Process exited with code 0]");

    document.getElementById("output").textContent = lines.join("\n");
    document.getElementById("message").textContent = includePause
        ? "Simulated with system(\"PAUSE\") enabled."
        : "Simulated standard exit (return 0).";
}

document.getElementById("runBtn").addEventListener("click", runProgram);

document.getElementById("pauseToggleBtn").addEventListener("click", () => {
    includePause = !includePause;
    runProgram();
});

document.getElementById("taskSelect").addEventListener("change", renderNote);

renderNote();
runProgram();