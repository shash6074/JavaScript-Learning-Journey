const productPrice = 1499.00
let quantity = 5
let totalPrice = productPrice*quantity
let discount = totalPrice * 0.1
console.log("Total Price Before Discount")
console.log(totalPrice)

console.log("Total Price After Discount of 10%")
totalPrice = totalPrice - discount
console.log(totalPrice)