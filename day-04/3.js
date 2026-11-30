function calculatePercentage(totalMarks, maxMarks){
    let percentage = (totalMarks/maxMarks) * 100
    return percentage
}


let firstPercentage = calculatePercentage(400, 500)
let secondPercentage = calculatePercentage(350, 500)
let thirdPercentage = calculatePercentage(450, 500)

console.log(firstPercentage)
console.log(secondPercentage)
console.log(thirdPercentage)