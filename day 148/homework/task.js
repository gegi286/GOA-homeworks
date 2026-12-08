// task1
let products = ["Laptop", "Phone", "Tablet", "Headphones", "Monitor", "Keyboard", "Mouse", "Smartwatch"]

let prices = [2500, 1200, 800, 150, 900, 100, 50, 300]

let quantities = [5, 12, 3, 20, 0, 15, 30, 8]

products.forEach(function (product, index) {
    console.log(product, "- ფასი:", prices[index], "- რაოდენობა:", quantities[index])
})

let increasedPrices = prices.map(function (price) {
    return price * 1.15
})

let over500Products = products.filter(function (product, index) {
    return prices[index] > 500
})

let over5QtyProducts = products.filter(function (product, index) {
    return quantities[index] > 5
})

let firstOver1000Index = prices.findIndex(function (price) {
    return price > 1000
})
let firstOver1000Product = products[firstOver1000Index]

let zeroQtyIndex = quantities.findIndex(function (qty) {
    return qty === 0
})

let hasOver2000 = prices.some(function (price) {
    return price > 2000
})

let allAboveZero = quantities.every(function (qty) {
    return qty > 0
})

console.log("15%-ით გაზრდილი ფასები:", increasedPrices)
console.log("ფასი > 500:", over500Products)
console.log("რაოდენობა > 5:", over5QtyProducts)
console.log("პირველი პროდუქტი ფასით > 1000:", firstOver1000Product)
console.log("0 რაოდენობის ინდექსი:", zeroQtyIndex)
console.log("არის ფასი > 2000?:", hasOver2000)
console.log("ყველა რაოდენობა > 0?:", allAboveZero)

// task2
let students = ["Goga", "Nika", "Saba", "Dachi", "Ana", "Luka", "Mariam", "Giorgi"]

let scores = [95, 67, 42, 88, 100, 55, 73, 35]

let attendance = [90, 75, 60, 95, 100, 80, 85, 50]

students.forEach(function (student, index) {
    console.log(student, "- ქულა:", scores[index], "- დასწრება:", attendance[index] + "%")
})

let bonusScores = scores.map(function (score) {
    return score + 5
})

let highScoreStudents = students.filter(function (student, index) {
    return scores[index] > 70
})

let highAttendanceStudents = students.filter(function (student, index) {
    return attendance[index] > 80
})

let firstOver90Index = scores.findIndex(function (score) {
    return score > 90
})
let firstOver90Student = students[firstOver90Index]

let below50Index = scores.findIndex(function (score) {
    return score < 50
})

let has100Score = scores.some(function (score) {
    return score === 100
})

let allOver50Score = scores.every(function (score) {
    return score > 50
})

let allOver60Attendance = attendance.every(function (att) {
    return att > 60
})

console.log("ბონუს ქულები (+5):", bonusScores)
console.log("ქულა > 70:", highScoreStudents)
console.log("დასწრება > 80%:", highAttendanceStudents)
console.log("პირველი მოსწავლე ქულით > 90:", firstOver90Student)
console.log("ქულა < 50 ინდექსი:", below50Index)
console.log("არის 100 ქულა?:", has100Score)
console.log("ყველას ქულა > 50?:", allOver50Score)
console.log("ყველას დასწრება > 60%?:", allOver60Attendance)

// task3
let movies = ["Interstellar", "Inception", "Avatar", "Titanic", "Joker", "Gladiator", "Coco", "Batman"]

let prices1 = [25, 20, 30, 15, 18, 22, 12, 28]

let availableSeats = [0, 12, 5, 20, 8, 3, 15, 0]

let ratings = [9.2, 8.8, 7.9, 7.5, 8.4, 8.6, 8.1, 9.0]

movies.forEach(function (movie, index) {
    console.log(
        movie,
        "- ფასი:",
        prices[index],
        "- თავისუფალი ადგილები:",
        availableSeats[index],
        "- რეიტინგი:",
        ratings[index]
    )
})

let increasedTicketPrices = prices.map(function (price) {
    return price * 1.2
})

let topRatedMovies = movies.filter(function (movie, index) {
    return ratings[index] > 8.5
})

let manySeatsMovies = movies.filter(function (movie, index) {
    return availableSeats[index] > 5
})

let firstUnder20Index = prices.findIndex(function (price) {
    return price < 20
})
let firstUnder20Movie = movies[firstUnder20Index]

let noSeatsIndex = availableSeats.findIndex(function (seats) {
    return seats === 0
})

let hasRatingOver9 = ratings.some(function (rating) {
    return rating > 9
})

let allPricesOver10 = prices.every(function (price) {
    return price > 10
})

let allHaveSeats = availableSeats.every(function (seats) {
    return seats > 0
})

console.log("20%-ით გაზრდილი ბილეთის ფასები:", increasedTicketPrices)
console.log("რეიტინგი > 8.5:", topRatedMovies)
console.log("თავისუფალი ადგილი > 5:", manySeatsMovies)
console.log("პირველი ფილმი ფასით < 20:", firstUnder20Movie)
console.log("0 თავისუფალი ადგილის ინდექსი:", noSeatsIndex)
console.log("არის რეიტინგი > 9?:", hasRatingOver9)
console.log("ყველა ბილეთი > 10?:", allPricesOver10)
console.log("ყველა ფილმს აქვს თავისუფალი ადგილი?:", allHaveSeats)

// task4
let teams = ["Real Madrid", "Barcelona", "Manchester City", "Liverpool", "Arsenal", "Bayern", "PSG", "Inter"]

let points = [75, 68, 82, 70, 65, 77, 60, 73]

let goals = [60, 55, 72, 58, 49, 63, 52, 57]

let wins = [24, 21, 26, 22, 20, 23, 18, 22]

teams.forEach(function (team, index) {
    console.log(
        team,
        "- ქულები:",
        points[index],
        "- გოლები:",
        goals[index],
        "- მოგებები:",
        wins[index]
    )
})

let bonusPoints = points.map(function (point) {
    return point + 3
})

let over70PointsTeams = teams.filter(function (team, index) {
    return points[index] > 70
})

let over60GoalsTeams = teams.filter(function (team, index) {
    return goals[index] > 60
})

let firstOver75Index = points.findIndex(function (point) {
    return point > 75
})
let firstOver75Team = teams[firstOver75Index]

let lowestPointsIndex = points.findIndex(function (point) {
    return point === 60
})

let hasOver25Wins = wins.some(function (win) {
    return win > 25
})

let allOver50Goals = goals.every(function (goal) {
    return goal > 50
})

let allMin18Wins = wins.every(function (win) {
    return win >= 18
})

console.log("ბონუს ქულები (+3):", bonusPoints)
console.log("ქულები > 70:", over70PointsTeams)
console.log("გოლები > 60:", over60GoalsTeams)
console.log("პირველი გუნდი ქულებით > 75:", firstOver75Team)
console.log("ყველაზე ნაკლები ქულის (60) ინდექსი:", lowestPointsIndex)
console.log("არის მოგება > 25?:", hasOver25Wins)
console.log("ყველას გოლები > 50?:", allOver50Goals)
console.log("ყველას მინიმუმ 18 მოგება?:", allMin18Wins)

// task5
let games = ["Minecraft", "GTA VI", "Fortnite", "FIFA", "Valorant", "Roblox", "Cyberpunk", "The Witcher"]

let prices2 = [30, 40, 0, 50, 0, 0, 60, 45]

let ratings1 = [9.0, 9.5, 8.2, 7.8, 8.7, 7.5, 8.9, 9.3]

let downloads = [1000, 950, 2000, 800, 1500, 3000, 600, 750]

games.forEach(function (game, index) {
    console.log(
        game,
        "- ფასი:",
        prices[index],
        "- რეიტინგი:",
        ratings[index],
        "- ჩამოტვირთვები:",
        downloads[index]
    )
})

let increasedRatings = ratings.map(function (rating) {
    return rating + 0.5
})

let highRatedGames = games.filter(function (game, index) {
    return ratings[index] > 8.5
})

let freeGames = games.filter(function (game, index) {
    return prices[index] === 0
})

let popularGames = games.filter(function (game, index) {
    return downloads[index] > 1000
})

let firstRatingOver9Index = ratings.findIndex(function (rating) {
    return rating > 9
})
let firstRatingOver9Game = games[firstRatingOver9Index]

let firstFreeGameIndex = prices.findIndex(function (price) {
    return price === 0
})

let hasDownloadsOver2500 = downloads.some(function (count) {
    return count > 2500
})

let allRatingsOver7 = ratings.every(function (rating) {
    return rating > 7
})

let allDownloadsOver500 = downloads.every(function (count) {
    return count > 500
})

console.log("0.5-ით გაზრდილი რეიტინგები:", increasedRatings)
console.log("რეიტინგი > 8.5:", highRatedGames)
console.log("უფასო თამაშები:", freeGames)
console.log("ჩამოტვირთვები > 1000:", popularGames)
console.log("პირველი თამაში რეიტინგით > 9:", firstRatingOver9Game)
console.log("პირველი უფასო თამაშის ინდექსი:", firstFreeGameIndex)
console.log("არის ჩამოტვირთვები > 2500?:", hasDownloadsOver2500)
console.log("ყველა რეიტინგი > 7?:", allRatingsOver7)
console.log("ყველა ჩამოტვირთვა > 500?:", allDownloadsOver500)

// the end;)