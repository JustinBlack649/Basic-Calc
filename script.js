function displayValue(value) {
    document.getElementById("textField").innerHTML += value;
}

function clearDisplay() {
    document.getElementById("textField").innerHTML = "";
}

function equalTo() {
    let expression = document.getElementById("textField").innerHTML;
    let result = eval(expression);
    document.getElementById("textField").innerHTML = result
}

function deleteLast() {
    let display = document.getElementById("textField");
    display.innerHTML = display.innerHTML.slice(0, -1);
}