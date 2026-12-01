// task1
const words = ["apple", "banana", "cat", "elephant", "dog", "pineapple"]
const longWords = words.filter(function(word) {
    return word.length > 5
})
console.log(longWords)

// task 2
const numbers = [15, 7, 30, 10, 45, 22, 60, 9]
const divisibleBy15 = numbers.filter(function(num) {
    return num % 3 === 0 && num % 5 === 0
})
console.log(divisibleBy15)

// task 3
const mixedData = [10, "hello", true, 42, null, 3.14, undefined, "99", 0]
const onlyNumbers = mixedData.filter(function(item) {
    return typeof item === "number"
})
console.log(onlyNumbers)