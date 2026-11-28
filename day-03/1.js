const productPrice = 1499.00
let quantity = 5
const discount = 10
let totalPrice = productPrice*quantity

console.log("Total Price Before Discount")
console.log(totalPrice)

console.log("Total Price After Discount of 10%")
totalPrice = totalPrice - totalPrice*0.01
console.log(totalPrice)