function calculatePercentage(totalMarks, maxMarks){
    let percentage = (totalMarks/maxMarks) * 100
    return percentage
}


let firstpercentage = calculatePercentage(400, 500)
let secondpercentage = calculatePercentage(350, 500)
let thirdpercentage = calculatePercentage(450, 500)

console.log(firstpercentage)
console.log(secondpercentage)
console.log(thirdpercentage)