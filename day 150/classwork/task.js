// task1
let user = {
    firstName: "Goga",
    lastName: "Chalauri",
    age: 20,
    city: "Tbilisi",
    email: "goga@gmail.com",
    balance: 1500,
    isVerified: false,

    "my name": "Goga Chalauri",
    "favorite game": "Minecraft",
    "home address": "Tbilisi, Georgia",
    "phone number": "555123456"
}
//1 გამოტანა firstnames - ის და lastName - ის dot notaton.
console.log(user.firstName)
console.log(user.lastName)

//2 გამოტანა "my name" - ის და "favorite game" - ის bracket notaton.
console.log(user["my name"])
console.log(user["favorite game"])

//3 შეცვლა city - ბათუმით.
user.city = "batumi"

//4 შეცვლა "home address" - ი "Batumi, Georgia" - ი.
user["home address"] = "Batumi, Georgia"

//5 შეცვლა balance - 2500 - ით.
user.balance = 2500

//6 შეცვლა "phone number" - ის  "599987654"-ით.
user["phone number"] = "599987654"

//7 დაამატება ახალი property country - ის მნიშვნელობით "Georgia".
user["property country"] = "Georgia"

//8 დაამატება რთული key "favorite movie" - ის მნიშვნელობით "Interstellar".
user["favorite movie"] = "Interstellar"

//9 დამატება რთული key "account type" - ის მნიშვნელობით "Premium".
user["account type"] = "Premium"

//10 შეცვლა isVerified - ის true-ით.
user.isVerified = true

//11 წაშლა age property - ის.
delete user.age

//12 წაშლა "favorite game" property - ის.
delete user["favorite game"]

//13 წაშლა "phone number" property - ის.
delete user["phone number"]

//14 შეცვლა "my name" - ის "Goga C."-ით.
user["my name"] = "Goga C."

//15 გამოტანა მთლიანად განახლებული user ობიექტის.
console.log(user)


// task2
let student = {
    name: "Goga",
    age: 16,
    grade: "10th",
    points: 95,
    //1 introduce() - გამოიტანს კონსოლში მოსწავლის სახელს და წლოვანებას.
    introduce: function() {
        console.log(student.name)
        console.log(student.age)
    },

    //2 showGrade() - გამოიტანს კონსოლში მოსწავლის კლასს.
    showGrade: function() {
        console.log(student.grade)
    }
}


student.introduce()
student.showGrade()