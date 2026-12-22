//task1
const products = [
    { name: "Laptop", price: 2500, category: "Electronics", stock: 5 },
    { name: "Phone", price: 1200, category: "Electronics", stock: 0 },
    { name: "Book", price: 30, category: "Education", stock: 12 },
    { name: "Keyboard", price: 150, category: "Electronics", stock: 8 },
    { name: "Notebook", price: 15, category: "Education", stock: 0 }
]

products.forEach(function(item) {
    console.log(item.name + " - " + item.price)
})

const inStockProducts = products.filter(function(item) {
    return item.stock > 0
})

const priceIncreased = products.map(function(item) {
    return {
        name: item.name,
        price: item.price * 1.1,
        category: item.category,
        stock: item.stock
    }
})

const book = products.find(function(item) {
    return item.name === "Book"
})

const hasOutOfStock = products.some(function(item) {
    return item.stock === 0
})

const allOver10 = products.every(function(item) {
    return item.price > 10
})

for (let key in products[0]) {
    console.log(key + ": " + products[0][key])
}

//task2
const students = [
    { name: "Goga", age: 16, grade: 95, subject: "JavaScript" },
    { name: "Nika", age: 17, grade: 72, subject: "Python" },
    { name: "Ana", age: 16, grade: 88, subject: "JavaScript" },
    { name: "Luka", age: 18, grade: 45, subject: "Python" },
    { name: "Mari", age: 17, grade: 100, subject: "JavaScript" }
]

students.forEach(function(student) {
    console.log(student.name + ": " + student.grade)
})

const topStudents = students.filter(function(student) {
    return student.grade > 80
})

const nameAndGrade = students.map(function(student) {
    return {
        name: student.name,
        grade: student.grade
    }
})

const firstPython = students.find(function(student) {
    return student.subject === "Python"
})

const hasFailing = students.some(function(student) {
    return student.grade < 50
})

const allOlderThan15 = students.every(function(student) {
    return student.age > 15
})

for (let key in students[2]) {
    console.log(key + ": " + students[2][key])
}

//task3
const cars = [
    { brand: "BMW", model: "M5", year: 2020, price: 45000, automatic: true },
    { brand: "Mercedes", model: "C63", year: 2018, price: 38000, automatic: true },
    { brand: "Toyota", model: "Camry", year: 2022, price: 28000, automatic: false },
    { brand: "Audi", model: "RS7", year: 2021, price: 60000, automatic: true },
    { brand: "Honda", model: "Civic", year: 2015, price: 12000, automatic: false }
]

cars.forEach(function(car) {
    console.log(car.brand, car.model, car.year, car.price, car.automatic)
})

const newerCars = cars.filter(function(car) {
    return car.year >= 2020
})

const autoCars = cars.filter(function(car) {
    return car.automatic === true
})

const carLabels = cars.map(function(car) {
    return car.brand + " " + car.model + " - " + car.price + "$"
})

const toyota = cars.find(function(car) {
    return car.brand === "Toyota"
})

const hasOver50k = cars.some(function(car) {
    return car.price > 50000
})

const allAfter2010 = cars.every(function(car) {
    return car.year > 2010
})

let mostExpensiveCar = cars[0]
for (let i = 1; i < cars.length; i++) {
    if (cars[i].price > mostExpensiveCar.price) {
        mostExpensiveCar = cars[i]
    }
}
for (let key in mostExpensiveCar) {
    console.log(key + ": " + mostExpensiveCar[key])
}

//task4
const games = [
    { title: "Minecraft", rating: 9.5, players: 120000, genre: "Adventure" },
    { title: "GTA V", rating: 9.2, players: 95000, genre: "Action" },
    { title: "FIFA", rating: 7.8, players: 70000, genre: "Sports" },
    { title: "CS2", rating: 8.7, players: 150000, genre: "Shooter" },
    { title: "Fortnite", rating: 8.9, players: 200000, genre: "Action" }
]

games.forEach(function(game) {
    console.log(game.title + ": " + game.rating)
})

const topGames = games.filter(function(game) {
    return game.rating > 9
})

const boostedGames = games.map(function(game) {
    return {
        title: game.title,
        rating: game.rating + 0.5,
        players: game.players,
        genre: game.genre
    }
})

const shooterGame = games.find(function(game) {
    return game.genre === "Shooter"
})

const hasOver100kPlayers = games.some(function(game) {
    return game.players > 100000
})

const allOver7 = games.every(function(game) {
    return game.rating > 7
})

let bestGame = games[0]
for (let i = 1; i < games.length; i++) {
    if (games[i].rating > bestGame.rating) {
        bestGame = games[i]
    }
}
for (let key in bestGame) {
    console.log(key + ": " + bestGame[key])
}

//task5
const rooms = [
    { room: 101, type: "Standard", price: 100, booked: true, guests: 2 },
    { room: 102, type: "VIP", price: 300, booked: false, guests: 0 },
    { room: 103, type: "Standard", price: 120, booked: false, guests: 0 },
    { room: 104, type: "Luxury", price: 500, booked: true, guests: 4 },
    { room: 105, type: "VIP", price: 350, booked: true, guests: 3 }
]

rooms.forEach(function(item) {
    console.log("Room " + item.room + " - " + item.type + " - " + item.price)
})

const freeRooms = rooms.filter(function(item) {
    return item.booked === false
})

const crowdedBookedRooms = rooms.filter(function(item) {
    return item.booked === true && item.guests > 2
})

const roomTexts = rooms.map(function(item) {
    return "Room " + item.room + " - " + item.type + " - " + item.price + "$"
})

const firstVip = rooms.find(function(item) {
    return item.type === "VIP"
})

const hasOver400 = rooms.some(function(item) {
    return item.price > 400
})

const allOver50 = rooms.every(function(item) {
    return item.price > 50
})

for (let key in rooms[3]) {
    console.log(key + ": " + rooms[3][key])
}

const freeVipRooms = rooms.filter(function(item) {
    return item.booked === false && item.type === "VIP"
})

const roomsPlus20 = rooms.map(function(item) {
    return {
        room: item.room,
        type: item.type,
        price: item.price + 20,
        booked: item.booked,
        guests: item.guests
    }
})

//task6
const productsV2 = [
    { name: "Laptop", price: 2500, category: "Electronics", stock: 4, rating: 4.8 },
    { name: "Phone", price: 1200, category: "Electronics", stock: 0, rating: 4.5 },
    { name: "Book", price: 30, category: "Education", stock: 20, rating: 4.9 },
    { name: "Keyboard", price: 150, category: "Electronics", stock: 7, rating: 3.8 },
    { name: "Chair", price: 400, category: "Furniture", stock: 3, rating: 4.2 },
    { name: "Desk", price: 700, category: "Furniture", stock: 0, rating: 4.6 },
    { name: "Mouse", price: 80, category: "Electronics", stock: 15, rating: 4.7 }
]

const stockAndHighRating = productsV2.filter(function(item) {
    return item.stock > 0 && item.rating > 4.5
})

const pricePlus15 = productsV2.map(function(item) {
    return {
        name: item.name,
        price: item.price * 1.15,
        category: item.category,
        stock: item.stock,
        rating: item.rating
    }
})

const cheapElectronics = productsV2.filter(function(item) {
    return item.category === "Electronics" && item.price < 1000
})

const stockOver10 = productsV2.find(function(item) {
    return item.stock > 10
})

const deskIndex = productsV2.findIndex(function(item) {
    return item.name === "Desk"
})

const has49 = productsV2.some(function(item) {
    return item.rating === 4.9
})

const allPositivePrice = productsV2.every(function(item) {
    return item.price > 0
})

productsV2.forEach(function(item) {
    console.log(item.name + ": " + (item.price * item.stock))
})

let priciestProduct = productsV2[0]
for (let i = 1; i < productsV2.length; i++) {
    if (productsV2[i].price > priciestProduct.price) {
        priciestProduct = productsV2[i]
    }
}
for (let key in priciestProduct) {
    console.log(key + ": " + priciestProduct[key])
}

//task7
const players = [
    { name: "Giorgi", age: 24, position: "Forward", goals: 18, assists: 7, salary: 5000, injured: false },
    { name: "Nika", age: 27, position: "Midfielder", goals: 8, assists: 15, salary: 4500, injured: false },
    { name: "Luka", age: 21, position: "Defender", goals: 2, assists: 4, salary: 3000, injured: true },
    { name: "Data", age: 29, position: "Forward", goals: 22, assists: 5, salary: 7000, injured: false },
    { name: "Ana", age: 23, position: "Midfielder", goals: 6, assists: 12, salary: 4000, injured: false },
    { name: "Mari", age: 25, position: "Defender", goals: 1, assists: 8, salary: 3500, injured: true },
    { name: "Saba", age: 20, position: "Forward", goals: 11, assists: 3, salary: 3800, injured: false }
]

const fitTopForwards = players.filter(function(player) {
    return player.injured === false && player.position === "Forward" && player.goals > 10
})

const playmakers = players.filter(function(player) {
    return player.position === "Midfielder" && player.assists > 10
})

const withContribution = players.map(function(player) {
    return {
        name: player.name,
        age: player.age,
        position: player.position,
        goals: player.goals,
        assists: player.assists,
        salary: player.salary,
        injured: player.injured,
        totalContribution: player.goals + player.assists
    }
})

const namesAndPositions = players.map(function(player) {
    return {
        name: player.name,
        position: player.position
    }
})

const over20Goals = players.find(function(player) {
    return player.goals > 20
})

let lowestSalaryIndex = 0
for (let i = 1; i < players.length; i++) {
    if (players[i].salary < players[lowestSalaryIndex].salary) {
        lowestSalaryIndex = i
    }
}

const hasCompleteStar = players.some(function(player) {
    return player.goals > 15 && player.assists > 10
})

const allOver3000 = players.every(function(player) {
    return player.salary > 3000
})

players.forEach(function(player) {
    console.log(player.name + ": " + (player.goals + player.assists))
})

let topScorer = players[0]
for (let i = 1; i < players.length; i++) {
    if (players[i].goals > topScorer.goals) {
        topScorer = players[i]
    }
}
for (let key in topScorer) {
    console.log(key + ": " + topScorer[key])
}

const salaryPlus20 = players.map(function(player) {
    return {
        name: player.name,
        age: player.age,
        position: player.position,
        goals: player.goals,
        assists: player.assists,
        salary: player.salary * 1.2,
        injured: player.injured
    }
})

const fitAttackersAndMids = players.filter(function(player) {
    return player.injured === false && (player.position === "Forward" || player.position === "Midfielder")
})

// the end;)