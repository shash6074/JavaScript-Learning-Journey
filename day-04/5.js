const calculateDiscount = (price, discountPercentage) => price * (discountPercentage/100)

const disc1 = calculateDiscount(1000, 10)
const disc2 = calculateDiscount(2000, 20)
const disc3 = calculateDiscount(500, 5)

console.log(disc1)
console.log(disc2)
console.log(disc3)