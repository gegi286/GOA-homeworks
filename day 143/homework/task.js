// task1
let i = 1

do {
    console.log(i)
    i = i + 1
} while (i <= 10)

// task2
let j = 10

do {
    console.log(j)
    j = j - 1
} while (j >= 1)

// task3
let k = 2

do {
    console.log(k)
    k = k + 2
} while (k <= 20)

// task4
let n = Number(prompt("Enter number:"))
let sum = 0
let m = 1

do {
    sum = sum + m
    m = m + 1
} while (m <= n)

console.log(sum)

// task5
let product = 1
let p = 1

do {
    product = product * p
    p = p + 1
} while (p <= 10)

console.log(product)

// task6
let password

do {
    password = prompt("Enter password:")
} while (password !== "javascript123")

console.log("Access Granted!")

// task7
let secretNumber = 7
let guess

do {
    guess = Number(prompt("Guess number:"))
} while (guess !== secretNumber)

console.log("You Win!")

// task8
let num

do {
    num = Number(prompt(":"))
} while (num <= 0)

console.log("Valid Number!")

// task9
let count = 0
let val

do {
    val = Number(prompt("Enter number:"))
    if (val !== 0) {
        count = count + 1
    }
} while (val !== 0)

console.log(count)

// task10
let x = 1

do {
    if (x % 3 === 0) {
        console.log(x)
    }
    x = x + 1
} while (x <= 50)

// task11
let totalScore = 0
let score

do {
    score = Number(prompt("Enter score:"))
    totalScore = totalScore + score
} while (score !== 0)

console.log(totalScore)

// task12
let totalCount = 0
let positiveCount = 0
let negativeCount = 0
let totalSum = 0
let item

do {
    item = Number(prompt("Enter number:"))
    if (item !== 0) {
        totalCount = totalCount + 1
        totalSum = totalSum + item
        if (item > 0) {
            positiveCount = positiveCount + 1
        } else {
            negativeCount = negativeCount + 1
        }
    }
} while (item !== 0)

console.log("all numbers:", totalCount)
console.log("დადებითი:", positiveCount)
console.log("უარყოფითი:", negativeCount)
console.log("Sum:", totalSum)

// task13
for (let a = 1; a <= 20; a = a + 1) {
    if (a === 10) {
        break
    }
    console.log(a)
}

// task14
for (let b = 1; b <= 30; b = b + 1) {
    if (b === 20) {
        break
    }
    if (b % 2 === 0) {
        console.log(b)
    }
}

// task15
let numbers15 = [4, 8, 12, 15, 20, 25, 30]

for (let c = 0; c < numbers15.length; c = c + 1) {
    if (numbers15[c] === 15) {
        console.log("Found!")
        break
    }
}

// task16
let loggedIn = false

for (let d = 1; d <= 5; d = d + 1) {
    let pass = prompt("Enter password:")
    if (pass === "admin123") {
        console.log("Login Successful!")
        loggedIn = true
        break
    }
}

if (!loggedIn) {
    console.log("Account Locked!")
}

// task17
let numbers17 = [12, 8, 5, 14, -3, 9, -7, 20]

for (let e = 0; e < numbers17.length; e = e + 1) {
    if (numbers17[e] < 0) {
        console.log(numbers17[e])
        break
    }
}

// the end;)