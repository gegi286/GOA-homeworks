// task1
let i = 0
while (i < 20) {
    console.log("gegi")
    i++
}

// task2
let j = 0
while (j < 20) {
    console.log(j)
    j++
}

// task3
let k = 40
while (k < 60) {
    console.log(k)
    k++
}

// task4
let l = 20
while(l < 50){
    if(i % 2 === 0){
        console.log(l)
    }
    l++
}

// task5
let z = 20
while (z < 50) {
    console.log(z)
    z += 3
}

// task6
const names = ["giorgi", "ana" ,"aleksandre" ,"nika" ,"mariami" ,"daviti"]
let v = 0

while (v < names.length) {
    if (names[v].length > 5) {
        console.log(names[v])
    }
    v++
}

// task7
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const evenNumbers = []
let b = 0

while (b < numbers.length) {
    if (numbers[b] % 2 === 0) {
        evenNumbers.push(numbers[b])
    }
    b++
}

console.log(evenNumbers)

// task8
const mixedData = [25, "gamarjoba", true, 3.14, "javascripti", [1, 2], "kodi"]
let s = 0

while (s < mixedData.length) {
    if (typeof mixedData[s] === "string") {
        console.log(mixedData[s])
    }
    s++
}

// the end;)