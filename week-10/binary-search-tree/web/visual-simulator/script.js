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

function printConsole() {
    const output = document.getElementById("output");
    if (root === null) {
        output.textContent = "Empty tree.";
        return;
    }
    const lines = [];
    printNode(root, 0, lines);
    output.textContent = lines.join("\n");
}

function getHeight(node) {
    if (node === null) {
        return 0;
    }
    return 1 + Math.max(getHeight(node.left), getHeight(node.right));
}

function createSvgElement(tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const key in attrs) {
        el.setAttribute(key, attrs[key]);
    }
    return el;
}

function drawNode(svg, node, x, y, offsetX) {
    if (node === null) {
        return;
    }

    const levelHeight = 70;
    const nextOffset = Math.max(offsetX / 2, 28);

    if (node.left !== null) {
        const line = createSvgElement("line", {
            x1: x,
            y1: y,
            x2: x - offsetX,
            y2: y + levelHeight,
            class: "edge"
        });
        svg.appendChild(line);
        drawNode(svg, node.left, x - offsetX, y + levelHeight, nextOffset);
    }

    if (node.right !== null) {
        const line = createSvgElement("line", {
            x1: x,
            y1: y,
            x2: x + offsetX,
            y2: y + levelHeight,
            class: "edge"
        });
        svg.appendChild(line);
        drawNode(svg, node.right, x + offsetX, y + levelHeight, nextOffset);
    }

    const circle = createSvgElement("circle", {
        cx: x,
        cy: y,
        r: 20,
        class: "node-circle"
    });
    svg.appendChild(circle);

    const text = createSvgElement("text", {
        x: x,
        y: y,
        class: "node-text"
    });
    text.textContent = node.data;
    svg.appendChild(text);
}

function drawTree() {
    const svg = document.getElementById("treeSvg");
    svg.innerHTML = "";

    if (root === null) {
        svg.setAttribute("width", 800);
        svg.setAttribute("height", 120);
        const text = createSvgElement("text", {
            x: 400,
            y: 60,
            fill: "#777",
            "text-anchor": "middle",
            "font-size": "16"
        });
        text.textContent = "Empty tree.";
        svg.appendChild(text);
        return;
    }

    const height = getHeight(root);
    const width = Math.max(800, Math.pow(2, height - 1) * 70);
    const svgHeight = Math.max(220, height * 70 + 40);

    svg.setAttribute("width", width);
    svg.setAttribute("height", svgHeight);

    drawNode(svg, root, width / 2, 40, width / 4);
}

function renderAll() {
    drawTree();
    printConsole();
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
    renderAll();
}

function handleReset() {
    root = null;
    finished = false;
    document.getElementById("message").textContent = "";
    document.getElementById("valueInput").value = "";
    renderAll();
}

document.getElementById("insertBtn").addEventListener("click", handleInsert);
document.getElementById("resetBtn").addEventListener("click", handleReset);
document.getElementById("valueInput").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        handleInsert();
    }
});

renderAll();
