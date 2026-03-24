document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.querySelector('.start-btn');

    startBtn.addEventListener('click', (e) => {
        e.preventDefault(); // stop instant jump

        document.body.classList.add('fade-out');

        setTimeout(() => {
            window.location.href = "/index";
        }, 500); // match CSS duration
    });
});

function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function deleteLast() {
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

function calculate() {
    let display = document.getElementById("display");
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}