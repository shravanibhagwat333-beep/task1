function addValue(value) {
    document.getElementById("error").innerText = "";
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
    document.getElementById("error").innerText = "";
}

function calculate() {
    let input = document.getElementById("display").value;

    let pattern = /^[0-9+\-*/.]+$/;

    if (input === "") {
        alert("Please enter an expression");
        return;
    }

    if (!pattern.test(input)) {
        document.getElementById("error").innerText =
            "Invalid input! Only numbers and + - * / are allowed.";
        return;
    }

    try {
        let result = eval(input);

        if (result === Infinity || isNaN(result)) {
            throw "Math Error";
        }

        document.getElementById("display").value = result;
    } catch (e) {
        alert("Invalid calculation!");
        clearDisplay();
    }
}
