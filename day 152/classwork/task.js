// task1
let products = [
    { name: "Laptop", price: 2500, category: "Electronics", brand: "Lenovo" },
    { name: "Shoes", price: 180, category: "Clothing", brand: "Nike" },
    { name: "Phone", price: 1200, category: "Electronics", brand: "Samsung" },
    { name: "T-shirt", price: 50, category: "Clothing", brand: "Adidas" },
    { name: "Watch", price: 350, category: "Accessories", brand: "Casio" }
];
let count = 0
let count1 = 0
for (let i of products)
    console.log(i.name)

    console.log(i.name, i.price , i.category, i.brand)

    if(i.category === "Electronics"){
        console.log(i.category)
    }

    console.log(count += products.price)

    if(i.price > 200){
        console.log(i.price)
    }
    if (products.category === "Clothing") {
        count1++

}