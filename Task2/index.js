const numberInput = document.getElementById("number-input")
const confirmButton = document.getElementById("confirm-button")
const resultDiv = document.getElementById("result-text")

confirmButton.addEventListener("click", () => {
    let inputValue = numberInput.value

    if (inputValue.trim() == "" || isNaN(Number(inputValue))) {
        resultDiv.style.color = "red"
        resultDiv.textContent = "Incorrect value"
        return
    }

    let number = Number(inputValue)

    if (number % 2 == 0) {
        resultDiv.style.color = "green"
        resultDiv.textContent = "Even number"
    } else if (number % 2 == 1) {
        resultDiv.style.color = "blue"
        resultDiv.textContent = "Odd number"
    } else {
        resultDiv.style.color = "black"
        resultDiv.textContent = "Neither even nor odd"
    }
})