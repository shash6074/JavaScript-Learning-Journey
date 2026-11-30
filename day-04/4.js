const calculateSalary = function(basicSalary, bonus){
    let totalSalary = basicSalary + bonus
    return totalSalary
}

let sal1 = calculateSalary(20000, 5000)
let sal2 = calculateSalary(30000, 7000)
let sal3 = calculateSalary(40000, 10000)

console.log(sal1)
console.log(sal2)
console.log(sal3)