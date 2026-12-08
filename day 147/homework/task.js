// task1
function getCount(str) {
    const vowels = ['a', 'e', 'i', 'o', 'u']
    let count = 0

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++
        }
    }

    return count
}

// task2
function disemvowel(str) {
    let vowels = "aeiouAEIOU"
    let result = ""

    for (let i = 0; i < str.length; i++) {
        let letter = str[i]
        let isVowel = vowels.includes(letter)

        if (isVowel === false) {
            result = result + letter
        }
    }

    return result
}

// task3
function squareDigits(num) {
    let numStr = String(num)
    let resultStr = ""

    for (let i = 0; i < numStr.length; i++) {
        let digit = Number(numStr[i])
        let squared = digit * digit
        resultStr = resultStr + String(squared)
    }

    return Number(resultStr)

}

// task4
let parts = numbers.split(" ")
let highest = Number(parts[0])
let lowest = Number(parts[0])

for (let i = 1; i < parts.length; i++) {
    let current = Number(parts[i])

    if (current > highest) {
        highest = current
    }

    if (current < lowest) {
        lowest = current
    }
}

return `${highest} ${lowest}`

// task5
function filter_list(l) {
    let numbers = []
    for (let i = 0; i < l.length; i++) {
        let item = l[i]
        let isNumber = typeof item === "number"

        if (isNumber) {
            numbers.push(item)
        }
    }

    return numbers
}

// task6
function descendingOrder(n) {
    let numStr = String(n)
    let digits = numStr.split("")

    digits.sort(function (a, b) {
        return b - a
    })

    let sortedStr = digits.join("")
    return Number(sortedStr)
}

// task7
var isSquare = function (n) {
    if (n < 0) {
        return false
    }

    let root = Math.sqrt(n)
    let isWhole = Number.isInteger(root)

    return isWhole
}

// task8
function getMiddle(s) {
    let len = s.length
    let mid = Math.floor(len / 2)

    if (len % 2 === 1) {
        return s[mid]
    } else {
        return s[mid - 1] + s[mid]
    }
}

// task9
function isIsogram(str) {
    let lowerStr = str.toLowerCase()
    let seenLetters = []

    for (let i = 0; i < lowerStr.length; i++) {
        let letter = lowerStr[i]

        if (seenLetters.includes(letter)) {
            return false
        }

        seenLetters.push(letter)
    }

    return true
}

// task10
function XO(str) {
    let lowerStr = str.toLowerCase()
    let xCount = 0
    let oCount = 0

    for (let i = 0; i < lowerStr.length; i++) {
        let char = lowerStr[i]

        if (char === "x") {
            xCount = xCount + 1
        }

        if (char === "o") {
            oCount = oCount + 1
        }
    }

    return xCount === oCount
}

// taks11
function solution(str, ending) {
    let result = str.endsWith(ending)
    return result
}

// task12
// ver gavige

// task13
function findShort(s) {
    let words = s.split(" ")
    let shortest = words[0].length

    for (let i = 1; i < words.length; i++) {
        let currentLength = words[i].length

        if (currentLength < shortest) {
            shortest = currentLength
        }
    }

    return shortest
}

// task14
function sumTwoSmallestNumbers(numbers) {
    let lowest = Infinity
    let secondLowest = Infinity

    for (let i = 0; i < numbers.length; i++) {
        let current = numbers[i]

        if (current < lowest) {
            secondLowest = lowest
            lowest = current
        } else if (current < secondLowest) {
            secondLowest = current
        }
    }

    return lowest + secondLowest
}

// task15
function accum(s) {
    let parts = []

    for (let i = 0; i < s.length; i++) {
        let char = s[i]
        let firstPart = char.toUpperCase()
        let lowerChar = char.toLowerCase()
        let repeatPart = lowerChar.repeat(i)
        let group = firstPart + repeatPart

        parts.push(group)
    }

    return parts.join("-")
}

// task16
function getSum(a, b) {
    if (a === b) {
        return a
    }

    let start = Math.min(a, b)
    let end = Math.max(a, b)
    let sum = 0

    for (let i = start; i <= end; i++) {
        sum = sum + i
    }

    return sum
}

// task17
function friend(friends) {
    let result = []

    for (let i = 0; i < friends.length; i++) {
        let name = friends[i]

        if (name.length === 4) {
            result.push(name)
        }
    }

    return result
}

// task18
function maskify(cc) {
    let result = ""
    let visibleStart = cc.length - 4

    for (let i = 0; i < cc.length; i++) {
        if (i < visibleStart) {
            result = result + "#"
        } else {
            result = result + cc[i]
        }
    }

    return result
}

// task19
function addBinary(a, b) {
    let sum = a + b
    let binary = sum.toString(2)

    return binary
}

// task20
function isTriangle(a, b, c) {
    if (a <= 0 || b <= 0 || c <= 0) {
        return false
    }

    let check1 = a + b > c
    let check2 = a + c > b
    let check3 = b + c > a

    return check1 && check2 && check3

}

// the end;)