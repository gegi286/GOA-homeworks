
// task1
let secretNumber = 7
let userGuess
let attempts = 0

do {
    userGuess = Number(prompt("Enter number:"))
    attempts++
    if (userGuess !== secretNumber) {
        alert("Try again!")
    } else {
        alert("Correct! You guessed it!")
    }
} while (userGuess !== secretNumber)

console.log("Sum of attempts: " + attempts)