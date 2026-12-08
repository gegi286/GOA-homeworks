// task1
let products = ["Laptop", "Phone", "Tablet", "Headphones", "Keyboard", "Mouse", "Monitor", "Camera"]
let thing = products.find((item) => {
    return item.length > 6
})

let products1 = ["Laptop", "Phone", "Tablet", "Headphones", "Keyboard", "Mouse", "Monitor", "Camera"]
let things = products1.some((item) => {
    return item[0] === "H"
})

let products2 = ["Laptop", "Phone", "Tablet", "Headphones", "Keyboard", "Mouse", "Monitor", "Camera"]
let things1 = products2.every((item) => {
    return item.length >= 5
})
console.log(products)
console.log(products1)
console.log(products2)

// task2
let scores = [45, 82, 67, 95, 38, 100, 73, 55, 88, 29, 91, 64, 77]
scores.forEach(function(score){
    console.log(score)
})

let var1 = scores.map(function(score){
    return score + 5
})

let var2 = scores.filter(function(score){
    return score > 70
})

let var3 = scores.findIndex(function(score){
    return score < 50
})

let var4 = scores.find(function(score){
    return score > 90
})

let var5 = scores.some(function(score){
    return score === 100
})

let var6 = scores.every(function(score){
    return score > 20
})

// the end;)