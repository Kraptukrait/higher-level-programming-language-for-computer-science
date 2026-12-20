function readNumbers() {
    const inputs = document.querySelectorAll(".num-input");
    const msg = document.getElementById("message");
    const values = [];

    for (let i = 0; i < inputs.length; i++) {
        const raw = inputs[i].value.trim();
        const num = Number(raw);
        if (raw === "" || Number.isNaN(num) || !Number.isInteger(num)) {
            msg.textContent = `Input ${i + 1}: please enter a valid integer.`;
            return null;
        }
        values.push(num);
    }

    msg.textContent = "";
    return values;
}

function findMinMax(numbers) {
    let maxVal = numbers[0];
    let minVal = numbers[0];
    let posMax = 1;
    let posMin = 1;

    for (let i = 0; i < numbers.length; i++) {
        if (maxVal < numbers[i]) {
            maxVal = numbers[i];
            posMax = i + 1;
        }
        if (minVal > numbers[i]) {
            minVal = numbers[i];
            posMin = i + 1;
        }
    }

    return { minVal, posMin, maxVal, posMax };
}

function renderVisual(numbers, res) {
    const box = document.getElementById("visualBox");
    box.innerHTML = "";

    for (let i = 0; i < numbers.length; i++) {
        const pos = i + 1;
        const isMin = pos === res.posMin;
        const isMax = pos === res.posMax;

        const card = document.createElement("div");
        card.className = "card";
        if (isMin && isMax) card.classList.add("card-both");
        else if (isMin) card.classList.add("card-min");
        else if (isMax) card.classList.add("card-max");

        const posEl = document.createElement("div");
        posEl.className = "card-pos";
        posEl.textContent = `#${pos}`;

        const valEl = document.createElement("div");
        valEl.className = "card-val";
        valEl.textContent = numbers[i];

        const tagEl = document.createElement("div");
        tagEl.className = "card-tag";
        if (isMin && isMax) tagEl.textContent = "MIN & MAX";
        else if (isMin) tagEl.textContent = "MIN";
        else if (isMax) tagEl.textContent = "MAX";
        else tagEl.textContent = " ";

        card.appendChild(posEl);
        card.appendChild(valEl);
        card.appendChild(tagEl);
        box.appendChild(card);
    }
}

function analyze() {
    const numbers = readNumbers();
    if (!numbers) return;

    const res = findMinMax(numbers);
    renderVisual(numbers, res);

    document.getElementById("output").textContent = [
        `Number ${res.posMin} was the smallest of the entered numbers and is: ${res.minVal}`,
        `Number ${res.posMax} was the largest of the entered numbers and is: ${res.maxVal}`
    ].join("\n");
}

document.getElementById("analyzeBtn").addEventListener("click", analyze);

document.getElementById("randomBtn").addEventListener("click", () => {
    const inputs = document.querySelectorAll(".num-input");
    inputs.forEach((input) => {
        input.value = Math.floor(Math.random() * 101) - 50;
    });
    analyze();
});

analyze();
