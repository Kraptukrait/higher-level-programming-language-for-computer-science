class TreeNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

let root = null;
let finished = false;

function insert(node, value) {
    if (node === null) {
        return new TreeNode(value);
    }
    if (value < node.data) {
        node.left = insert(node.left, value);
    } else if (value > node.data) {
        node.right = insert(node.right, value);
    }
    return node;
}

function printNode(node, depth, lines) {
    if (node === null) {
        return;
    }
    printNode(node.right, depth + 1, lines);

    let prefix = "";
    for (let i = 0; i < depth; i++) {
        prefix += "++";
    }
    lines.push(prefix + node.data);

    printNode(node.left, depth + 1, lines);
}

function printTree() {
    const output = document.getElementById("output");
    if (root === null) {
        output.textContent = "Empty tree.";
        return;
    }
    const lines = [];
    printNode(root, 0, lines);
    output.textContent = lines.join("\n");
}

function handleInsert() {
    const input = document.getElementById("valueInput");
    const message = document.getElementById("message");

    if (finished) {
        message.textContent = "Input ended (99 was entered). Click Reset to start again.";
        return;
    }

    const value = parseInt(input.value, 10);
    if (isNaN(value)) {
        message.textContent = "Please enter a valid number.";
        return;
    }

    message.textContent = "";

    if (value === 99) {
        finished = true;
        message.textContent = "Finished (99 entered). Final tree shown below.";
    } else {
        root = insert(root, value);
    }

    input.value = "";
    input.focus();
    printTree();
}

function handleReset() {
    root = null;
    finished = false;
    document.getElementById("message").textContent = "";
    document.getElementById("valueInput").value = "";
    printTree();
}

document.getElementById("insertBtn").addEventListener("click", handleInsert);
document.getElementById("resetBtn").addEventListener("click", handleReset);
document.getElementById("valueInput").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        handleInsert();
    }
});
