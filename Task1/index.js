const ageInput = document.getElementById("age-input")
const confirmButton = document.getElementById("confirm-button")
const resultDiv = document.getElementById("result-text")

confirmButton.addEventListener("click", () => {
    let inputValue = ageInput.value.trim()
    if (inputValue == "" || isNaN(Number(inputValue))) {
        resultDiv.textContent = "Enter a correct age value"
        resultDiv.style.color = 'red'
        return
    }

    let age = Number(inputValue)

    if (age < 18) {
        resultDiv.textContent = "Minor"
        resultDiv.style.color = "blue"
    } else {
        resultDiv.textContent = "Adult"
        resultDiv.style.color = "green"
    }
    
})