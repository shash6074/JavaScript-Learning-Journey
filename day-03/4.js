// Student Eligibility Checker

const studentName = "Kumar"
const age = 22
const marks = 89.56
const attendance = 78

const result = age >= 18 && marks >= 40 && attendance >= 75
if(result){
    console.log("Eligible")
}
else{
    console.log("Not Eligible")
}

console.log(`Student Name: ${studentName}`)
console.log(`Age: ${age}`)
console.log(`Marks: ${marks}`)
console.log(`Attendance: ${attendance}`)

console.log(`Result: ${result}`)