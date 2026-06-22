const gradeInput = document.getElementById("grade-input")
const confirmButton = document.getElementById("confirm-button")
const resultDiv = document.getElementById("result-text")

confirmButton.addEventListener("click", () => {
    let inputValue = gradeInput.value
    let number = Number(inputValue)

    if (inputValue.trim() == "" || isNaN(number) || number > 100 || number < 0) {
        resultDiv.style.color = "red"
        resultDiv.textContent = "Incorrect grade"
        return
    }

    if (number < 60) {
        resultDiv.style.color = "blue"
        resultDiv.textContent = "Failed"
    } else {
        resultDiv.style.color = "green"
        resultDiv.textContent = "Passed"
    }
})

