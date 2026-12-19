// Task 1
let student = {
    firstName: "Goga",
    lastName: "Chalauri",
    age: 17,
    city: "Tbilisi",
    grade: 10,
    average: 9.5,
    isActive: true,
    school: "Public School"
}

let stringCount1 = 0
let maxNum1 = null

for (let key in student) {
    let value = student[key]
    console.log(key + ":", value)

    if (typeof value === "string") {
        console.log("String:", value)
        stringCount1++
    }

    if (typeof value === "number") {
        console.log("Number:", value)
        if (maxNum1 === null || value > maxNum1) {
            maxNum1 = value
        }
    }
}

console.log("String count:", stringCount1)
console.log("Max number:", maxNum1)

student.age = 18
student.hobby = "Coding"
delete student.school
console.log("Updated student:", student)


// Task 2
let player = {
    username: "Shadow",
    level: 15,
    health: 100,
    coins: 750,
    weapon: "Sword",
    isAlive: true,
    speed: 20,
    experience: 450
}

let numSum2 = 0
let minNum2 = null
let numCount2 = 0

for (let key in player) {
    let value = player[key]
    console.log(key + ":", value)

    if (typeof value === "number") {
        console.log("Number:", value)
        numSum2 += value
        numCount2++
        if (minNum2 === null || value < minNum2) {
            minNum2 = value
        }
    }
}

console.log("Number sum:", numSum2)
console.log("Min number:", minNum2)
console.log("Number count:", numCount2)

player.armor = "Diamond"
player.health = 80
delete player.weapon
console.log("Updated player:", player)


// Task 3
let restaurant = {
    name: "Food House",
    city: "Tbilisi",
    tables: 15,
    workers: 8,
    isOpen: true,
    rating: 4.8,
    phone: "555123456",
    dailyIncome: 2500,
    delivery: false
}

let numSum3 = 0
let boolCount3 = 0

for (let key in restaurant) {
    let value = restaurant[key]
    console.log(key + ":", value)

    if (typeof value === "boolean") {
        console.log("Boolean:", value)
        boolCount3++
    }

    if (typeof value === "number") {
        console.log("Number:", value)
        numSum3 += value
        if (value > 10) {
            console.log("Number > 10:", value)
        }
    }
}

console.log("Number sum:", numSum3)
console.log("Boolean count:", boolCount3)

restaurant.country = "Georgia"
restaurant.dailyIncome = 3500
delete restaurant.phone
console.log("Updated restaurant:", restaurant)


// Task 4
let data4 = {
    name: "Goga",
    age: 17,
    city: "Tbilisi",
    score1: 85,
    score2: 95,
    score3: 70,
    isStudent: true,
    isWorking: false,
    hobby: "Programming",
    experience: 2
}

let stringCount4 = 0
let numberCount4 = 0
let boolCount4 = 0
let numSum4 = 0
let maxNum4 = null
let minNum4 = null

for (let key in data4) {
    let value = data4[key]
    console.log(key + ":", value)

    if (typeof value === "string") {
        stringCount4++
    } else if (typeof value === "number") {
        numberCount4++
        numSum4 += value
        if (maxNum4 === null || value > maxNum4) maxNum4 = value
        if (minNum4 === null || value < minNum4) minNum4 = value
        if (value > 80) {
            console.log("Over 80:", key, value)
        }
    } else if (typeof value === "boolean") {
        boolCount4++
    }
}

console.log("Strings:", stringCount4, "Numbers:", numberCount4, "Booleans:", boolCount4)
console.log("Number sum:", numSum4)
console.log("Max number:", maxNum4)
console.log("Min number:", minNum4)

data4.country = "Georgia"
data4.score2 = 100
delete data4.isWorking
console.log("Updated data:", data4)


// Task 5
let school = {
    name: "Future School",
    city: "Tbilisi",
    studentCount: 850,
    teacherCount: 45,
    room1: 25,
    room2: 30,
    room3: 28,
    isOpen: true,
    director: "Giorgi",
    schoolAge: 15
}

let startsWithSCount = 0
let roomCapacitySum = 0

for (let key in school) {
    let value = school[key]
    console.log(key + ":", value)

    if (key.endsWith("Count")) {
        console.log("Ends with Count:", key, value)
    }

    if (key.includes("room")) {
        console.log("Includes room:", key, value)
    }

    if (typeof value === "number") {
        console.log("Number:", key, value)
    }

    if (key.includes("o")) {
        console.log("Includes o:", key, value)
    }

    if (key.startsWith("s")) {
        startsWithSCount++
    }

    if (key.startsWith("room")) {
        roomCapacitySum += value
    }
}

console.log("Keys starting with s:", startsWithSCount)
console.log("Room capacity sum:", roomCapacitySum)


// Task 6
let shop = {
    name: "Tech World",
    city: "Batumi",
    phone: "555123456",
    laptopPrice: 2500,
    phonePrice: 1800,
    mousePrice: 100,
    keyboardPrice: 200,
    isOpen: true,
    owner: "Nika",
    workers: 12
}

let stringCount6 = 0
let priceSum6 = 0

for (let key in shop) {
    let value = shop[key]
    console.log(key + ":", value)

    if (key.includes("Price")) {
        console.log("Includes Price:", key, value)
    }

    if (key.endsWith("Price") && value > 500) {
        console.log("Price > 500:", key, value)
    }

    if (key.includes("o")) {
        console.log("Includes o:", key, value)
    }

    if (typeof value === "string") {
        stringCount6++
    }

    if (key.endsWith("Price")) {
        priceSum6 += value
    }
}

console.log("String count:", stringCount6)
console.log("Price sum:", priceSum6)

shop.monitorPrice = 900
shop.mousePrice = 150
console.log("Updated shop:", shop)


// Task 7
let player7 = {
    username: "Shadow",
    level: 25,
    health: 100,
    maxHealth: 150,
    coins: 500,
    weapon: "Sword",
    weaponLevel: 5,
    isAlive: true,
    armor: "Diamond",
    armorLevel: 8,
    speed: 20
}

let levelEndsCount = 0
let levelSum = 0

for (let key in player7) {
    let value = player7[key]
    console.log(key + ":", value)

    if (key.includes("Level")) {
        console.log("Includes Level:", key, value)
    }

    if (key.startsWith("w")) {
        console.log("Starts with w:", key, value)
    }

    if (typeof value === "number" && key.includes("Health")) {
        console.log("Health number:", key, value)
    }

    if (key.endsWith("Level")) {
        levelEndsCount++
    }

    if (typeof value === "number" && key.includes("Level")) {
        levelSum += value
    }

    if (typeof value === "boolean") {
        console.log("Boolean:", key, value)
    }
}

console.log("Level ends count:", levelEndsCount)
console.log("Level sum:", levelSum)

player7.damage = 75
delete player7.armor
console.log("Updated player:", player7)


// Task 8
let data8 = {
    firstName: "Goga",
    lastName: "Chalauri",
    age: 17,
    score1: 85,
    score2: 95,
    score3: 65,
    exam1: 90,
    exam2: 75,
    isStudent: true,
    isWorking: false,
    city: "Tbilisi",
    courseName: "JavaScript",
    coursePrice: 500,
    courseDuration: 6
}

let scoreSum = 0
let examSum = 0
let numberCount8 = 0
let sKeyCount8 = 0

for (let key in data8) {
    let value = data8[key]
    console.log(key + ":", value)

    if (key.includes("score")) {
        console.log("Includes score:", key, value)
    }

    if (key.includes("exam")) {
        console.log("Includes exam:", key, value)
    }

    if (key.startsWith("score")) {
        scoreSum += value
    }

    if (key.startsWith("exam")) {
        examSum += value
    }

    if (key.endsWith("Name")) {
        console.log("Ends with Name:", key, value)
    }

    if (typeof value === "string" && key.includes("c")) {
        console.log("String with c in key:", key, value)
    }

    if (typeof value === "number") {
        numberCount8++
    }

    if (key.includes("s")) {
        sKeyCount8++
    }
}

console.log("Score sum:", scoreSum)
console.log("Exam sum:", examSum)
console.log("Number count:", numberCount8)
console.log("Keys with s:", sKeyCount8)

data8.country = "Georgia"
data8.coursePrice = 700
delete data8.isWorking
console.log("Updated data:", data8) 

// the end;)