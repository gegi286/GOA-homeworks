// task1
let oddSum = 0

for (let i = 1; i <= 50; i++) {
    if (i % 2 !== 0) {
        oddSum += i
        if (oddSum > 100) {
            break
        }
    }
}

console.log(oddSum)

// task2
let numbers = [5, 12, 18, 7, 25, 30, 9, 40]

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 30) {
        break
    }
    if (numbers[i] > 10) {
        console.log(numbers[i])
    }
}

// task3
let scores = [45, 67, 82, 91, 38, 75, 100, 55]

for (let i = 0; i < scores.length; i++) {
    if (scores[i] === 100) {
        break
    }
    if (scores[i] < 50) {
        console.log("Failed!")
    } else if (scores[i] >= 90) {
        console.log("Excellent!")
    }
}

// task4
let accessGranted = false

for (let i = 1; i <= 4; i++) {
    let code = Number(prompt("Enter the code: "))
    if (code === 2026) {
        console.log("Access Granted!")
        accessGranted = true
        break
    }
}

if (!accessGranted) {
    console.log("Access Denied!")
}

// task5
let targetNumbers = [12, 25, 8, 34, 17, 50, 9, 60]
let found = false

for (let i = 0; i < targetNumbers.length; i++) {
    if (targetNumbers[i] > 20 && targetNumbers[i] % 3 === 0) {
        console.log(targetNumbers[i])
        found = true
        break
    }
}

if (!found) {
    console.log("Not Found!")
}

// task6
let prices = [15, 25, 10, 40, 30, 50, 20]
let totalPrice = 0

for (let i = 0; i < prices.length; i++) {
    totalPrice += prices[i]
    if (totalPrice > 100) {
        break
    }
}

console.log(totalPrice)

// task7
let sampleNumbers = [8, 14, 21, 6, 35, 42, 11, 50]
let evenCount = 0

for (let i = 0; i < sampleNumbers.length; i++) {
    if (sampleNumbers[i] > 30 && sampleNumbers[i] % 5 === 0) {
        break
    }
    if (sampleNumbers[i] % 2 === 0) {
        evenCount++
    }
}

console.log(evenCount)

// task8
let ageAccepted = false

for (let i = 1; i <= 5; i++) {
    let age = Number(prompt("Enter your age: "))
    if (age >= 18 && age <= 60) {
        console.log("Valid Age!")
        ageAccepted = true
        break
    } else {
        console.log("Invalid Age!")
    }
}

if (!ageAccepted) {
    console.log("Attempts Finished!")
}