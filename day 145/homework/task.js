// Task 1
let numbers1 = [5, 10, 15, 20, 25]
numbers1.forEach(function(num) {
    console.log(num)
})


// Task 2
let numbers2 = [2, 4, 6, 8, 10]
numbers2.forEach(function(num) {
    console.log(num * 2)
})


// Task 3
let names3 = ["nika", "ana", "giorgi", "mariam"]
names3.forEach(function(name) {
    console.log(name.toUpperCase())
})


// Task 4
let prices4 = [100, 250, 400, 150, 300]
prices4.forEach(function(price) {
    console.log(price + 50)
})


// Task 5
let numbers5 = [12, 7, 24, 9, 16, 31, 40]
numbers5.forEach(function(num) {
    if (num % 2 === 0) {
        console.log(num)
    }
})


// Task 6
let scores6 = [95, 45, 78, 32, 88, 60]
scores6.forEach(function(score) {
    if (score >= 90) {
        console.log("Excellent")
    } else if (score >= 70) {
        console.log("Good")
    } else {
        console.log("Needs Improvement")
    }
})


// Task 7
let prices7 = [120, 450, 80, 600, 250]
prices7.forEach(function(price) {
    if (price > 300) {
        console.log("Expensive")
    } else {
        console.log("Cheap")
    }
})


// Task 8
let numbers8 = [2, 4, 6, 8, 10]
let doubled8 = numbers8.map(function(num) {
    return num * 2
})
console.log(doubled8)


// Task 9
let numbers9 = [3, 5, 7, 9, 11]
let squared9 = numbers9.map(function(num) {
    return num * num
})
console.log(squared9)


// Task 10
let names10 = ["nika", "ana", "giorgi", "luka"]
let upperNames10 = names10.map(function(name) {
    return name.toUpperCase()
})
console.log(upperNames10)


// Task 11
let prices11 = [100, 200, 300, 400]
let newPrices11 = prices11.map(function(price) {
    return price + 100
})
console.log(newPrices11)


// Task 12
let ages12 = [12, 15, 18, 20, 25]
let newAges12 = ages12.map(function(age) {
    return age + 5
})
console.log(newAges12)


// Task 13
let scores13 = [95, 45, 78, 32, 88, 60]
let statusList13 = scores13.map(function(score) {
    if (score >= 90) {
        return "Excellent"
    } else if (score >= 70) {
        return "Good"
    } else {
        return "Bad"
    }
})
console.log(statusList13)


// Task 14
let numbers14 = ["10", "20", "30", "40", "50"]
let numList14 = numbers14.map(function(item) {
    return Number(item)
})
console.log(numList14)


// Task 15
let numbers15 = [12, 5, 24, 7, 18, 31, 40, 9]
let tripled15 = numbers15.map(function(num) {
    return num * 3
})

let sum15 = 0
tripled15.forEach(function(num) {
    if (num % 2 === 0) {
        console.log("Even: " + num)
    } else {
        console.log("Odd: " + num)
    }
    sum15 += num
})
console.log("Sum:", sum15)


// Task 16
let scores16 = [45, 90, 67, 32, 100, 78, 55, 88]
let addedScores16 = scores16.map(function(score) {
    return score + 10
})

let passedCount16 = 0
let failedCount16 = 0

addedScores16.forEach(function(score) {
    let displayScore = score > 100 ? 100 : score
    console.log(displayScore)

    if (displayScore >= 70) {
        console.log("Passed")
        passedCount16++
    } else {
        console.log("Failed")
        failedCount16++
    }
})

console.log("Passed count:", passedCount16)
console.log("Failed count:", failedCount16)


// Task 17
let prices17 = [120, 450, 80, 600, 250, 1000, 75, 350]
let updatedPrices17 = prices17.map(function(price) {
    return price * 1.2
})

let expensiveCount17 = 0
let mediumCount17 = 0
let cheapCount17 = 0
let total17 = 0

updatedPrices17.forEach(function(price) {
    total17 += price
    if (price > 500) {
        console.log("Expensive")
        expensiveCount17++
    } else if (price >= 200) {
        console.log("Medium")
        mediumCount17++
    } else {
        console.log("Cheap")
        cheapCount17++
    }
})

console.log("Expensive count:", expensiveCount17)
console.log("Medium count:", mediumCount17)
console.log("Cheap count:", cheapCount17)
console.log("Total updated price:", total17)

// the end;)