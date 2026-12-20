const VALID_BOARD = [
    [5, 3, 4, 6, 7, 8, 9, 1, 2],
    [6, 7, 2, 1, 9, 5, 3, 4, 8],
    [1, 9, 8, 3, 4, 2, 5, 6, 7],
    [8, 5, 9, 7, 6, 1, 4, 2, 3],
    [4, 2, 6, 8, 5, 3, 7, 9, 1],
    [7, 1, 3, 9, 2, 4, 8, 5, 6],
    [9, 6, 1, 5, 3, 7, 2, 8, 4],
    [2, 8, 7, 4, 1, 9, 6, 3, 5],
    [3, 4, 5, 2, 8, 6, 1, 7, 9]
];

const INVALID_BOARD = [
    [5, 3, 4, 6, 7, 8, 9, 1, 2],
    [6, 7, 2, 1, 9, 5, 3, 4, 8],
    [1, 9, 8, 3, 4, 2, 5, 6, 7],
    [8, 5, 9, 7, 6, 1, 4, 2, 3],
    [4, 2, 6, 8, 5, 3, 7, 9, 1],
    [7, 1, 3, 9, 2, 4, 8, 5, 6],
    [9, 6, 1, 5, 3, 7, 2, 8, 4],
    [2, 8, 7, 4, 1, 9, 6, 3, 5],
    [3, 4, 5, 2, 8, 6, 1, 7, 5]
];

function buildGrid() {
    const box = document.getElementById("gridBox");
    box.innerHTML = "";

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const input = document.createElement("input");
            input.type = "text";
            input.maxLength = 1;
            input.className = "cell-input";
            if (r === 2 || r === 5) {
                input.classList.add("border-bottom");
            }
            input.dataset.row = r;
            input.dataset.col = c;
            box.appendChild(input);
        }
    }
}

function setBoard(board) {
    const inputs = document.querySelectorAll(".cell-input");
    inputs.forEach((input) => {
        const r = Number(input.dataset.row);
        const c = Number(input.dataset.col);
        const val = board[r][c];
        input.value = val ? String(val) : "";
        input.classList.remove("cell-error");
    });
}

function readBoard() {
    const board = Array.from({ length: 9 }, () => Array(9).fill(0));
    const inputs = document.querySelectorAll(".cell-input");

    inputs.forEach((input) => {
        const r = Number(input.dataset.row);
        const c = Number(input.dataset.col);
        const val = Number(input.value.trim());
        board[r][c] = val >= 1 && val <= 9 ? val : 0;
        input.classList.remove("cell-error");
    });
    return board;
}

function markError(r, c) {
    const el = document.querySelector(`.cell-input[data-row="${r}"][data-col="${c}"]`);
    if (el) el.classList.add("cell-error");
}

function checkColumns(board, logs) {
    let valid = true;
    for (let col = 0; col < 9; col++) {
        const counts = Array(10).fill(0);
        for (let row = 0; row < 9; row++) {
            counts[board[row][col]]++;
        }
        for (let num = 1; num <= 9; num++) {
            if (counts[num] === 0) {
                logs.push(`Column ${col}: number ${num} is missing.`);
                valid = false;
            } else if (counts[num] > 1) {
                logs.push(`Column ${col}: number ${num} appears multiple times.`);
                valid = false;
                for (let row = 0; row < 9; row++) {
                    if (board[row][col] === num) markError(row, col);
                }
            }
        }
    }
    return valid;
}

function checkRows(board, logs) {
    let valid = true;
    for (let row = 0; row < 9; row++) {
        const counts = Array(10).fill(0);
        for (let col = 0; col < 9; col++) {
            counts[board[row][col]]++;
        }
        for (let num = 1; num <= 9; num++) {
            if (counts[num] === 0) {
                logs.push(`Row ${row}: number ${num} is missing.`);
                valid = false;
            } else if (counts[num] > 1) {
                logs.push(`Row ${row}: number ${num} appears multiple times.`);
                valid = false;
                for (let col = 0; col < 9; col++) {
                    if (board[row][col] === num) markError(row, col);
                }
            }
        }
    }
    return valid;
}

function checkBlocks(board, logs) {
    let valid = true;
    let blockNum = 0;
    for (let br = 0; br < 9; br += 3) {
        for (let bc = 0; bc < 9; bc += 3) {
            const counts = Array(10).fill(0);
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 3; c++) {
                    counts[board[br + r][bc + c]]++;
                }
            }
            for (let num = 1; num <= 9; num++) {
                if (counts[num] === 0) {
                    logs.push(`Block ${blockNum}: number ${num} is missing.`);
                    valid = false;
                } else if (counts[num] > 1) {
                    logs.push(`Block ${blockNum}: number ${num} appears multiple times.`);
                    valid = false;
                    for (let r = 0; r < 3; r++) {
                        for (let c = 0; c < 3; c++) {
                            if (board[br + r][bc + c] === num) markError(br + r, bc + c);
                        }
                    }
                }
            }
            blockNum++;
        }
    }
    return valid;
}

function runCheck() {
    const board = readBoard();
    const logs = [];

    const colOk = checkColumns(board, logs);
    const rowOk = checkRows(board, logs);
    const blockOk = checkBlocks(board, logs);
    const isValid = colOk && rowOk && blockOk;

    if (isValid) {
        logs.push("The Sudoku is valid.");
    }

    const msg = document.getElementById("message");
    msg.style.color = isValid ? "#2d6a4f" : "#b00";
    msg.textContent = isValid ? "Valid Sudoku." : "Invalid Sudoku.";

    document.getElementById("output").textContent = logs.join("\n");
}

buildGrid();
setBoard(VALID_BOARD);

document.getElementById("checkBtn").addEventListener("click", runCheck);
document.getElementById("validDemoBtn").addEventListener("click", () => {
    setBoard(VALID_BOARD);
    runCheck();
});
document.getElementById("invalidDemoBtn").addEventListener("click", () => {
    setBoard(INVALID_BOARD);
    runCheck();
});
document.getElementById("clearBtn").addEventListener("click", () => {
    setBoard(Array.from({ length: 9 }, () => Array(9).fill(0)));
    document.getElementById("message").textContent = "";
    document.getElementById("output").textContent = "Ready.";
});

runCheck();
