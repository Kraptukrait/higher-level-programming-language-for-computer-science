class ListNode {
    constructor(data) {
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

let head = null;

function append(value) {
    const newNode = new ListNode(value);
    if (head === null) {
        head = newNode;
        return;
    }
    let ptr = head;
    while (ptr.next !== null) {
        ptr = ptr.next;
    }
    ptr.next = newNode;
    newNode.prev = ptr;
}

function insertBefore(newValue, beforeValue) {
    let ptr = head;
    while (ptr !== null && ptr.data !== beforeValue) {
        ptr = ptr.next;
    }
    if (ptr === null) {
        append(newValue);
        return;
    }
    const newNode = new ListNode(newValue);
    newNode.next = ptr;
    newNode.prev = ptr.prev;

    if (ptr.prev !== null) {
        ptr.prev.next = newNode;
    } else {
        head = newNode;
    }
    ptr.prev = newNode;
}

function deleteValue(value) {
    let ptr = head;
    while (ptr !== null && ptr.data !== value) {
        ptr = ptr.next;
    }
    if (ptr === null) {
        return false;
    }
    if (ptr.prev !== null) {
        ptr.prev.next = ptr.next;
    } else {
        head = ptr.next;
    }
    if (ptr.next !== null) {
        ptr.next.prev = ptr.prev;
    }
    return true;
}

function toStringForward() {
    if (head === null) return "Empty list.";
    let result = "[ ";
    let ptr = head;
    while (ptr !== null) {
        result += ptr.data;
        result += ptr.next !== null ? " , " : " ";
        ptr = ptr.next;
    }
    return result + "]";
}

function toStringBackward() {
    if (head === null) return "Empty list.";
    let ptr = head;
    while (ptr.next !== null) {
        ptr = ptr.next;
    }
    let result = "[ ";
    while (ptr !== null) {
        result += ptr.data;
        result += ptr.prev !== null ? " , " : " ";
        ptr = ptr.prev;
    }
    return result + "]";
}

function render() {
    const output = document.getElementById("output");
    output.textContent =
        "Forward:  " + toStringForward() + "\n" +
        "Backward: " + toStringBackward();
}

function setMessage(text) {
    document.getElementById("message").textContent = text;
}

document.getElementById("appendBtn").addEventListener("click", () => {
    const val = parseInt(document.getElementById("valueInput").value, 10);
    if (isNaN(val)) {
        setMessage("Please enter a valid number in Value.");
        return;
    }
    append(val);
    setMessage("Appended " + val + ".");
    document.getElementById("valueInput").value = "";
    render();
});

document.getElementById("insertBtn").addEventListener("click", () => {
    const val = parseInt(document.getElementById("valueInput").value, 10);
    const before = parseInt(document.getElementById("beforeInput").value, 10);
    if (isNaN(val) || isNaN(before)) {
        setMessage("Please enter both Value and Before value.");
        return;
    }
    insertBefore(val, before);
    setMessage("Inserted " + val + " before " + before + " (or appended if not found).");
    document.getElementById("valueInput").value = "";
    document.getElementById("beforeInput").value = "";
    render();
});

document.getElementById("deleteBtn").addEventListener("click", () => {
    const val = parseInt(document.getElementById("valueInput").value, 10);
    if (isNaN(val)) {
        setMessage("Please enter a valid number in Value to delete.");
        return;
    }
    const removed = deleteValue(val);
    setMessage(removed ? "Deleted " + val + "." : "Value " + val + " not found.");
    document.getElementById("valueInput").value = "";
    render();
});

document.getElementById("demoBtn").addEventListener("click", () => {
    head = null;
    for (let i = 0; i < 10; i++) {
        append(i * i);
    }
    setMessage("Loaded demo values (0, 1, 4, ..., 81).");
    render();
});

document.getElementById("resetBtn").addEventListener("click", () => {
    head = null;
    setMessage("");
    render();
});

render();
