//Student Result Management System
//output should be as below;
// Student Name: Anil
// Subject 1: 85
// Subject 2: 78
// Subject 3: 92
// Subject 4: 65
// Subject 5: 80

// Total Marks: 400 / 500
// Percentage: 80%
// Grade: B
// Result: Pass

const studentName = "Anil"
const subjects = [85, 78, 92, 65, 80]
let sum = 0

for(let i = 0;i < 5;i++){
    sum+=subjects[i]
}

let totalMarks = sum / 500
let percentage = totalMarks * 100
let grade = ""

if(percentage > 90){
    grade = "A"
}
else if(percentage >= 65){
    grade = "B"
}
else if(percentage >= 40){
    grade = "C"
}
else{
    grade = "Fail"
}

let result = percentage > 40 ? "Pass" : "Fail"

//outputs
console.log(`Student Name: ${studentName}`)
for(let i = 0;i < 5;i++){
    console.log(`Subject ${i + 1}: ${subjects[i]}`)
}
console.log("\n")
console.log(`Total Marks: ${sum} / 500`)
console.log(`Percentage: ${percentage}`)
console.log(`Grade: ${grade}`)
console.log(`Result: ${result}`)