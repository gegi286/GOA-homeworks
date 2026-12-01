// Task 1
let numbers1 = [12, 45, 8, 23, 67, 90, 34, 15, 52, 100]

let over30 = numbers1.filter(function(num) {
    return num > 30
})
console.log("Over 30:", over30)

let tripled1 = numbers1.map(function(num) {
    return num * 3
})
console.log("Tripled:", tripled1)

numbers1.forEach(function(num) {
    if (num % 2 === 0) {
        console.log(num + " - Even")
    } else {
        console.log(num + " - Odd")
    }
})

let index67 = numbers1.findIndex(function(num) {
    return num === 67
})
console.log("Index of 67:", index67)


// Task 2
let prices2 = [120, 450, 80, 900, 250, 1500, 60, 700]

let over200 = prices2.filter(function(price) {
    return price > 200
})
console.log("Over 200:", over200)

let plus50 = prices2.map(function(price) {
    return price + 50
})
console.log("Plus 50:", plus50)

prices2.forEach(function(price) {
    if (price > 500) {
        console.log(price + " - Expensive")
    } else {
        console.log(price + " - Cheap")
    }
})

let index900 = prices2.findIndex(function(price) {
    return price === 900
})
console.log("Index of 900:", index900)


// Task 3
let scores3 = [45, 90, 67, 32, 100, 78, 55, 88, 20]

let over60 = scores3.filter(function(score) {
    return score > 60
})
console.log("Over 60:", over60)

let plus10 = scores3.map(function(score) {
    return score + 10
})
console.log("Plus 10:", plus10)

scores3.forEach(function(score) {
    if (score >= 50) {
        console.log(score + " - Passed")
    } else {
        console.log(score + " - Failed")
    }
})

let index100 = scores3.findIndex(function(score) {
    return score === 100
})
console.log("Index of 100:", index100)


// Task 4
let numbers4 = [3, 7, 12, 18, 21, 25, 30, 35, 40, 50]

let divBy5 = numbers4.filter(function(num) {
    return num % 5 === 0
})
console.log("Divisible by 5:", divBy5)

let squared4 = numbers4.map(function(num) {
    return num * num
})
console.log("Squared:", squared4)

numbers4.forEach(function(num) {
    console.log(num * 3)
})

let indexOver20 = numbers4.findIndex(function(num) {
    return num > 20
})
console.log("First index > 20:", indexOver20)


// Task 5
let names5 = [
    "Giorgi",
    "Ana",
    "Nika",
    "Alexander",
    "Mariam",
    "Luka",
    "Gabrieli"
]

let longNames5 = names5.filter(function(name) {
    return name.length > 5
})
console.log("Length > 5:", longNames5)

let upperNames5 = names5.map(function(name) {
    return name.toUpperCase()
})
console.log("Uppercase:", upperNames5)

names5.forEach(function(name) {
    console.log(name + " - " + name.length)
})

let indexMariam = names5.findIndex(function(name) {
    return name === "Mariam"
})
console.log("Index of Mariam:", indexMariam)


// Task 6
let numbers6 = [14, 25, 36, 47, 58, 69, 72, 83, 94, 105]

let final6 = numbers6
    .filter(function(num) {
        return num % 2 === 0
    })
    .map(function(num) {
        return num * 2
    })
    .filter(function(num) {
        return num > 100
    })

final6.forEach(function(num) {
    console.log(num)
})

let indexOver70 = numbers6.findIndex(function(num) {
    return num > 70
})
console.log("First index > 70:", indexOver70)


// Task 7
let numbers7 = [15, 28, 33, 42, 56, 67, 72, 85, 94, 105, 120, 135]

let final7 = numbers7
    .filter(function(num) {
        return num % 3 === 0 || num % 5 === 0
    })
    .map(function(num) {
        return num * 4
    })
    .filter(function(num) {
        return num > 100
    })

final7.forEach(function(num) {
    console.log(num)
})

let index7Over100 = numbers7.findIndex(function(num) {
    return num > 100
})
console.log("First index > 100:", index7Over100)


// Task 8
let names8 = [
    "Giorgi", "Ana", "Alexander", "Nika",
    "Mariam", "Luka", "Gabrieli", "Dato",
    "Sandro", "Elene"
]

let final8 = names8
    .filter(function(name) {
        return name.length > 5
    })
    .map(function(name) {
        return name.toUpperCase()
    })
    .filter(function(name) {
        return name.startsWith("A")
    })

final8.forEach(function(name) {
    console.log(name + " - " + name.length)
})

let indexShortName = names8.findIndex(function(name) {
    return name.length < 4
})
console.log("First index with length < 4:", indexShortName)


// Task 9
let firstGroup = [12, 45, 67, 80, 23]
let secondGroup = [90, 34, 56, 100, 15]
let merged9 = firstGroup.concat(secondGroup)

let final9 = merged9
    .filter(function(num) {
        return num > 40
    })
    .map(function(num) {
        return num * 3
    })
    .filter(function(num) {
        return num < 150
    })

final9.forEach(function(num) {
    console.log(num)
})

let index9Over50 = merged9.findIndex(function(num) {
    return num > 50
})
console.log("First index > 50 in merged:", index9Over50)


// Task 10
let numbers10 = [17, 24, 35, 42, 51, 68, 73, 84, 95, 102, 115, 126, 139, 150]

let final10 = numbers10
    .filter(function(num) {
        return num % 2 === 0 || num % 3 === 0
    })
    .map(function(num) {
        return num * num
    })
    .filter(function(num) {
        return num > 1000
    })
    .map(function(num) {
        return num - 500
    })
    .filter(function(num) {
        return num % 2 === 0
    })

final10.forEach(function(num) {
    console.log(num)
})

let index10Over100 = numbers10.findIndex(function(num) {
    return num > 100
})
console.log("First index > 100:", index10Over100)


// Task 11
let numbers11 = [12, 25, 8, 40, 15, 30]
let sum11 = numbers11.reduce(function(acc, num) {
    return acc + num
}, 0)
console.log("Sum:", sum11)


// Task 12
let numbers12 = [12, 7, 25, 40, 33, 18, 9, 50]
let evenSum12 = numbers12.reduce(function(acc, num) {
    if (num % 2 === 0) {
        return acc + num
    }
    return acc
}, 0)
console.log("Even sum:", evenSum12)


// Task 13
let names13 = ["Giorgi", "Ana", "Nika", "Mariam", "Luka"]
let totalChars13 = names13.reduce(function(acc, name) {
    return acc + name.length
}, 0)
console.log("Total characters:", totalChars13)


// Task 14
let numbers14 = [15, -8, 23, -12, 40, -5, 30, -20]

let positiveSum14 = numbers14.reduce(function(acc, num) {
    if (num > 0) {
        return acc + num
    }
    return acc
}, 0)

let negativeSum14 = numbers14.reduce(function(acc, num) {
    if (num < 0) {
        return acc + num
    }
    return acc
}, 0)

console.log("Positive sum:", positiveSum14)
console.log("Negative sum:", negativeSum14)


// Task 15
let numbers15 = [12, 45, 8, 67, 90, 23, 56, 100, 34, 75]

let totalSum15 = numbers15.reduce(function(acc, num) {
    return acc + num
}, 0)

let evenSum15 = numbers15.reduce(function(acc, num) {
    if (num % 2 === 0) {
        return acc + num
    }
    return acc
}, 0)

let oddSum15 = numbers15.reduce(function(acc, num) {
    if (num % 2 !== 0) {
        return acc + num
    }
    return acc
}, 0)

let over50Sum15 = numbers15.reduce(function(acc, num) {
    if (num > 50) {
        return acc + num
    }
    return acc
}, 0)

let average15 = totalSum15 / numbers15.length

console.log("Total sum:", totalSum15)
console.log("Even sum:", evenSum15)
console.log("Odd sum:", oddSum15)
console.log("Sum of numbers > 50:", over50Sum15)
console.log("Average:", average15)

// the end;)