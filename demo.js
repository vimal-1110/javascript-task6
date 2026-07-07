//Task 1 - Employee Bonus (Spread Operator)

let employee = {
    name: "Naveen",
    salary: 35000
}
let employee1 = {
    bonus: 50000,
    department: "developer"
}
let total = { ...employee, ...employee1 }
console.log(total)

// //Task 2 - Shopping Cart (Rest Operator)

function shopping(...a) {
    let total = a.reduce((sum, a) => sum + a, 0)
    console.log("item:", a.length)
    console.log("total:", total)
}
shopping(10, 20, 30, 40)


//Task 3 - Student Details (Object Destructuring)

let student = {
    name: "Rahul",
    age: 22,
    course: "MERN",
    city: "Chennai"
}
let { name, age, course, city } = student
console.log(name)
console.log(age)
console.log(course)
console.log(city)

//Task 4 - Online Food Order

let foods=[
"Pizza",
"Burger",
"Fries"
]
foods.pop(3)
foods.push("Coke","Ice Cream")
console.log(foods)

// Task 5 - Bank Transactions

let tansactions=[1000,2000,3000,4000]
tansactions.shift(1)
tansactions.unshift(500)
console.log(tansactions)

// Task 6 - Company Departments

let dept1=["HR","Sales"]
let dept2=["Developer","Testing"]
let total1=dept1.concat(dept2)
console.log(total1)

//Task 7 - Product Search

let products=[
"Laptop",
"Mouse",
"Keyboard",
"Monitor"
]
let search=prompt("enter product name")
if(products.includes(search)){
    console.log("Available")
}
else{
    console.log("Not Available")
}

//Task 8 - User Login (Callback Function)

function dashboard() {
    console.log("Dashboard Opened")
}
function login(callback) {
    console.log("Login Success")
    callback()
}
login(dashboard)

//Task 9 - Coupon Generator (Generator Function)

function* coupons() {
    yield "WELCOME10"
    yield "SAVE20"
    yield "MEGA50"
    yield "FREE100"
}
let coupon = coupons()
console.log(coupon.next().value)
console.log(coupon.next().value)
console.log(coupon.next().value)
console.log(coupon.next().value)

// Task 10 - Course Registration (Currying)

function course1(CourseName){
    return function(batch){
        return function(room){
            console.log("Course:",CourseName)
            console.log("Batch:",batch)
            console.log("Room:",room)
        }
    }
}
course1("JavaScript")("Morning")("Batch-36")

//Task 12 - Employee IDs
let ids=[101,102,103,104,105]
ids.splice(2,102,501,502,105)
console.log(ids)

//Task 13 - Sort Product Prices
let price=[
5000,
250,
700,
12000,
50
]
let sort1=price.sort()
console.log(sort1)

//Task 14 - Nested Categories

let data=["Electronics",["Mobiles",["Samsung","Apple"]]]
let [pro1,[pro2,[pro3,pro4]]]=data
console.log(pro1)
console.log(pro2)
console.log(pro3)
console.log(pro4)

//Task 15 - Company Team

let developers = [
    "John",
    "David"
]
let designers = [
    "Ram",
    "Kiran"
]
let total2 = [...developers, ...designers]
console.log(total2)

//Task 16 - Return Function

function calculateSalary(){
let salary=10000
let bonus=5000
return salary+bonus
}
let totalsalary=calculateSalary()
console.log(totalsalary)

//Task 17 - Scope Checking
if (true) {
    var a = 10
    let b = 20
    const c = 30

}
console.log(a) //work
console.log(b) //referenceError: b is not defined
console.log(c)//referenceError: c is not defined

//Task 18 - Customer Orders

let orders=[
"Pizza",
"Burger",
"Pizza",
"Sandwich",
"Pizza"
]
console.log("First Index:",orders.indexOf("Pizza"))
console.log("last Index:",orders.lastIndexOf("Pizza"))

//Task 19 - Flatten Product Categories
let items=[1,2,[3,4,[5,6]]]
console.log(items.flat(Infinity))

//Task 20 - Mini Shopping Cart Challenge

let cart = ["Mouse", "Keyboard"]
cart.push("Monitor")
cart.push("Laptop")
cart.pop("Keyboard")
console.log(cart.includes("Mouse") ? "Mouse Exists" : "Mouse Not Found");
let accessories = ["Webcam", "Speaker"]
let total3 = [...cart, ...accessories]
console.log(total3)