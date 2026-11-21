// task 1
let i = 1;
while (i <= 10) {
    console.log(i);
    i++;
}

// task 2
let i2 = 10;
while (i2 >= 1) {
    console.log(i2);
    i2--;
}
console.log("Start!");

// task 3
let i3 = 2;
while (i3 <= 20) {
    console.log(i3);
    i3 += 2;
}

// task 4
let i4 = 1;
while (i4 <= 25) {
    console.log(i4);
    i4 += 2;
}

// task 5
let i5 = 1;
let sum = 0;

while (i5 <= 10) {
    sum += i5;
    i5++;
}
console.log(sum);

// task 6
let i6 = 1
let product = 1

while (i6 <= 5) {
    product *= i6
    i6++
}
console.log(product)

// task 7
let num7 = Number(prompt("Enter number: "))
let i7 = 1

while (i7 <= 10) {
    console.log(`${num7} x ${i7} = ${num7 * i7}`)
    i7++
}

// task 8
let num8 = Number(prompt("enter even number: "))
let i8 = 1

while (i8 <= num8) {
    if (num8 % i8 === 0) {
        console.log(i8)
    }
    i8++
}

// task 9
let i9 = 1
let count = 0

while (i9 <= 50) {
    if (i9 % 2 === 0) {
        count++
    }
    i9++
}
console.log(count)

// task 10
let n = Number(prompt("შეიყვანეთ რიცხვი n:"))
let i10 = 1
let sum10 = 0

while (i10 <= n) {
    sum10 += i10
    i10++
}

let average = sum10 / n
console.log("ჯამი:", sum10)
console.log("საშუალო:", average)

// task 11
let secretNumber = 17
let guess = Number(prompt("გამოიცანით საიდუმლო რიცხვი:"))

while (guess !== secretNumber) {
    if (guess < secretNumber) {
        console.log("Too low!")
    } else {
        console.log("Too high!")
    }
    guess = Number(prompt("სცადეთ თავიდან:"))
}
console.log("Correct!")

// task 12
let sum12 = 0;
let num12 = Number(prompt("შეიყვანეთ რიცხვი (0 დასასრულებლად):"))

while (num12 !== 0) {
    if (num12 > 0) {
        sum12 += num12
    }
    num12 = Number(prompt("შეიყვანეთ რიცხვი (0 დასასრულებლად):"))
}
console.log("დადებითი რიცხვების ჯამი:", sum12)

// task 13
let num13 = Number(prompt("შეიყვანეთ დადებითი მთელი რიცხვი:"))
let sum13 = 0

while (num13 > 0) {
    sum13 += num13 % 10;
    num13 = Math.floor(num13 / 10)
}
console.log(sum13)

// task 15
let names = ["Goga", "Nika", "Saba"];
let surnames = ["Chalauri", "Beridze", "Maisuradze"]

for (let i = 0; i < names.length; i++) {
    for (let j = 0; j < surnames.length; j++) {
        console.log(names[i] + " " + surnames[j])
    }
}

// task 16
let first = [10, 20, 30, 40]
let second = [20, 50, 40, 60]

for (let i = 0; i < first.length; i++) {
    for (let j = 0; j < second.length; j++) {
        if (first[i] === second[j]) {
            console.log(first[i])
        }
    }
}

// task 17
let colors = ["Red", "Blue", "Green"]
let sizes = ["Small", "Medium", "Large"]

for (let i = 0; i < colors.length; i++) {
    for (let j = 0; j < sizes.length; j++) {
        console.log(`${colors[i]} - ${sizes[j]}`)
    }
}

// the end;)