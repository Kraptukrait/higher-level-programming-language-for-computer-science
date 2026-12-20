const DEMO_INPUT = [
    "5.3.4|.7.8.|9.1.2",
    "6.7.2|1.9.5|3.4.8",
    "1.9.8|3.4.2|5.6.7",
    "-----+-----+-----",
    "8.5.9|7.6.1|4.2.3",
    "4.2.6|8.5.3|7.9.1",
    "7.1.3|9.2.4|8.5.6",
    "-----+-----+-----",
    "9.6.1|5.3.7|2.8.4",
    "2.8.7|4.1.9|6.3.5",
    "3.4.5|2.8.6|1.7.9"
].join("\n");

function parseSudoku(rawText) {
    const board = Array.from({ length: 9 }, () => Array(9).fill(0));
    const lines = rawText.split(/\r?\n/).slice(0, 11);

    let row = 0;
    let col = 0;
    let count = 0;

    for (const line of lines) {
        for (let j = 0; j < line.length; j++) {
            const ch = line[j];
            if (ch >= "1" && ch <= "9" && row < 9) {
                board[row][col] = Number(ch);
                col++;
                count++;
                if (col === 9) {
                    col = 0;
                    row++;
                }
            }
        }
    }

    return { board, count };
}

function renderGrid(board) {
    const box = document.getElementById("gridBox");
    box.innerHTML = "";

    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            const cell = document.createElement("div");
            cell.className = "cell";
            if (i === 2 || i === 5) {
                cell.classList.add("border-bottom");
            }
            const val = board[i][j];
            if (val === 0) {
                cell.classList.add("cell-zero");
            }
            cell.textContent = val;
            box.appendChild(cell);
        }
    }
}

function formatConsole(board) {
    const lines = ["The Sudoku is:"];
    for (let i = 0; i < 9; i++) {
        if (i === 3 || i === 6) {
            lines.push("=======MM=======MM=======");
        }
        let rowStr = "";
        for (let j = 0; j < 9; j++) {
            if (j === 3 || j === 6) {
                rowStr += ";MM";
            }
            rowStr += ";" + board[i][j];
        }
        lines.push(rowStr);
    }
    return lines.join("\n");
}

function runParse() {
    const raw = document.getElementById("inputArea").value;
    const { board, count } = parseSudoku(raw);

    renderGrid(board);
    document.getElementById("output").textContent = formatConsole(board);
    document.getElementById("message").textContent =
        `Parsed ${count} digit(s) into 9x9 grid (missing cells stay 0).`;
}

document.getElementById("parseBtn").addEventListener("click", runParse);

document.getElementById("demoBtn").addEventListener("click", () => {
    document.getElementById("inputArea").value = DEMO_INPUT;
    runParse();
});

document.getElementById("clearBtn").addEventListener("click", () => {
    document.getElementById("inputArea").value = "";
    const empty = Array.from({ length: 9 }, () => Array(9).fill(0));
    renderGrid(empty);
    document.getElementById("output").textContent = "Ready.";
    document.getElementById("message").textContent = "";
});

document.getElementById("inputArea").value = DEMO_INPUT;
runParse();
