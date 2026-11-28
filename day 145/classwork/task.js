// task1
let names = ["goga", "gegi", "saba", "gio", "luka"]
names.forEach(item => {
    console.log(item.startsWith("g") ? item : "ar iwyeba g ze");
})

// task2
let nums = [7, 11, 20, 46, 22, 9, 33]
nums.forEach(item =>{
    if(item % 2 === 0){
        console.log(item)
    }
})

// task3
let some = ["goga", 7, 11.11, "gegi", true]
some.forEach(item =>{
    if(typeof item === "string"){
        console.log(item)
    }
})

// task4
let strings = ["gegi", "goga", "nika", "luka", "nugzari", "gela"]
let resultNames = strings.map(name => {
    if (name.length > 5) {
        return name + " grdzeli saxelia"
    } else {
        return name + " mokle saxelia"
    }
})

console.log(resultNames)

// task5
let numbers = [1, 2, 3, 4, 5, 6]

let evenAndOdd = numbers.map(num => num % 2 === 0 ? num * 100 : num * 200)

console.log(evenAndOdd)