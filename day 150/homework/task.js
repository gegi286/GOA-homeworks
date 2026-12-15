// task1
let phone = {
    brand: "Apple",
    model: "iPhone 15",
    battery: 80,
    volume: 50,
    showInfo: function () {
        console.log(phone.brand, phone.model)
    },
    charge: function (amount) {
        phone.battery = phone.battery + amount
    },
    useBattery: function (amount) {
        phone.battery = phone.battery - amount
    },
    changeVolume: function (amount) {
        phone.volume = amount
    }
}

phone.showInfo()
phone.charge(15)
phone.useBattery(25)
phone.changeVolume(75)
console.log(phone.battery, phone.volume)
console.log(phone)

// task2
let account = {
    owner: "Gegi",
    balance: 500,
    bankName: "TBC",
    showBalance: function () {
        console.log(account.balance)
    },
    deposit: function (amount) {
        account.balance = account.balance + amount
    },
    withdraw: function (amount) {
        account.balance = account.balance - amount
    },
    showOwner: function () {
        console.log(account.owner)
    }
}

account.showOwner()
account.showBalance()
account.deposit(200)
account.showBalance()
account.withdraw(120)
account.showBalance()
account.deposit(50)
account.withdraw(80)
console.log(account)

// task3
let character = {
    name: "Arthur",
    health: 100,
    level: 3,
    experience: 120,
    introduce: function () {
        console.log(character.name, "Level:", character.level)
    },
    takeDamage: function (amount) {
        character.health = character.health - amount
    },
    heal: function (amount) {
        character.health = character.health + amount
    },
    gainExperience: function (amount) {
        character.experience = character.experience + amount
    },
    showStats: function () {
        console.log(character.name, character.health, character.level, character.experience)
    }
}

character.introduce()
character.takeDamage(30)
character.heal(15)
character.gainExperience(80)
character.showStats()

// task4
let product = {
    name: "Gaming Mouse",
    price: 120,
    quantity: 20,
    category: "Accessories",
    showProduct: function () {
        console.log(product.name, product.price, product.quantity, product.category)
    },
    increasePrice: function (amount) {
        product.price = product.price + amount
    },
    decreasePrice: function (amount) {
        product.price = product.price - amount
    },
    addStock: function (amount) {
        product.quantity = product.quantity + amount
    },
    sell: function (amount) {
        product.quantity = product.quantity - amount
    }
}

product.showProduct()
product.increasePrice(30)
product.decreasePrice(10)
product.addStock(10)
product.sell(5)
product.showProduct()

// task5
let car = {
    brand: "BMW",
    model: "M3",
    color: "Black",
    fuel: 40,
    kilometers: 15000,
    showInfo: function () {
        console.log(car.brand, car.model, car.color, car.kilometers, car.fuel)
    },
    drive: function (distance) {
        car.kilometers = car.kilometers + distance
    },
    refuel: function (amount) {
        car.fuel = car.fuel + amount
    },
    showFuel: function () {
        console.log(car.fuel)
    },
    paint: function (newColor) {
        car.color = newColor
    }
}

car.showInfo()
car.drive(150)
car.refuel(20)
car.showFuel()
car.paint("Blue")
car.showInfo()

// task6
let student = {
    name: "Goga",
    age: 16,
    address: {
        city: "Tbilisi",
        street: "Rustaveli",
        number: 15
    },
    grades: {
        math: 95,
        english: 88,
        history: 76
    }
}

console.log(student.address.city)
console.log(student.grades.math)
student.address.city = "Batumi"
student.grades.english = 92
student.grades.physics = 90
delete student.address.street
student.address.country = "Georgia"
console.log(student)

// task7
let computer = {
    brand: "Asus",
    model: "ROG",
    specifications: {
        processor: "Intel i7",
        ram: 16,
        storage: 512
    },
    accessories: {
        keyboard: "RGB",
        mouse: "Logitech",
        headphones: "Sony"
    }
}

console.log(computer.specifications.processor)
console.log(computer.accessories.mouse)
computer.specifications.processor = "Intel i9"
computer.specifications.ram = 32
computer.specifications.gpu = "RTX 4070"
delete computer.accessories.headphones
computer.accessories.monitor = "LG UltraGear"
console.log(computer)

// task8
let store = {
    name: "Tech Store",
    location: {
        city: "Batumi",
        country: "Georgia"
    },
    product: {
        name: "Laptop",
        price: 1500,
        details: {
            color: "Black",
            weight: 2,
            warranty: 2
        }
    }
}

console.log(store.location.city)
console.log(store.product.price)
console.log(store.product.details.color)
store.product.name = "Ultrabook"
store.product.details.warranty = 3
store.product.details.brand = "Dell"
delete store.location.country
store.location.street = "Chavchavadze"
console.log(store)

// task9
let carObj = {
    brand: "BMW",
    model: "M5",
    engine: {
        type: "V8",
        horsepower: 600,
        volume: 4.4
    },
    owner: {
        name: "Nika",
        age: 25,
        address: {
            city: "Tbilisi",
            street: "Chavchavadze"
        }
    }
}

console.log(carObj.engine.type)
console.log(carObj.owner.name)
console.log(carObj.owner.address.city)
carObj.engine.horsepower = 625
carObj.owner.age = 26
carObj.engine.fuelType = "Petrol"
delete carObj.owner.address.street
carObj.owner.address.country = "Georgia"
console.log(carObj)

// task10
let game = {
    title: "Adventure Game",
    player: {
        name: "Alex",
        stats: {
            health: 100,
            level: 5,
            experience: 250
        },
        inventory: {
            weapon: "Sword",
            armor: "Shield",
            coins: 500
        }
    },
    settings: {
        sound: true,
        difficulty: "Hard"
    }
}

console.log(game.player.name)
console.log(game.player.stats.health)
console.log(game.player.inventory.weapon)
console.log(game.settings.difficulty)
game.player.name = "Leo"
game.player.stats.experience = 400
game.player.inventory.weapon = "Axe"
game.player.inventory.potion = "Health Potion"
delete game.settings.sound
game.player.stats.energy = 100
game.settings.language = "English"
game.player.inventory.coins = 750
console.log(game)

// the end;)