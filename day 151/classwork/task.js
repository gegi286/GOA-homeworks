// task1
let store = {
    name: "Tech Store",
    city: "Tbilisi",
    owner: "Goga",
    isOpen: true,
    productsCount: 6,
    iPhone: 2500,
    Samsung: 1800,
    Headphones: 300,
    Laptop: 4000,
    Mouse: 100,
    Keyboard: 250
}

// 1)გამოიტანე ყველა ქი დავალუე
for(let i in store){
    console.log(i , ":" , store[i])

// 2)გამოიტანეთ მხოლოდ ის თვისებები, რომელთა მნიშვნელობაც number ტიპისაა.
    if(store[i] === typeof(Number)){
        console.log(store[i])
}

// 3)გამოიტანეთ მხოლოდ ის თვისებები, რომელთა მნიშვნელობაც string ტიპისაა
    if(store[i] === typeof("string")){
        console.log(store[i])
}

// 4)დაითვალეთ ყველა პროდუქტის ფასის ჯამი. გაითვალისწინეთ, რომ უნდა შეკრიბოთ მხოლოდ ნამბერ ტიპის მნიშვნელობები.
    let count = 0
    if(store[i] === Number){
        count += store[i]
        console.log(count)
}

// 5)დაითვალეთ, რამდენი რიცხვითი მნიშვნელობა აქვს ობიექტს.
    let count1 = 0
    if(store[i] === Number){
        count =+ 1
        console.log(count1)
}
}













