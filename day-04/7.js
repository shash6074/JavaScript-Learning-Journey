const studentName = "Anil";
const subjects = [85, 78, 92, 65, 80];
const maxMarksPerSubject = 100;
const maxmarks = maxMarksPerSubject * subjects.length

function calculateTotal(subjects){
    let sum = 0
    for (let i = 0; i < subjects.length; i++) {
        sum += subjects[i];  
    }
    return sum
}
const totalMarks = calculateTotal(subjects)

function calculatePercentage (totalMarks, maxMarks){
    const percent = totalMarks/maxMarks * 100
    return percent
}
const percentage = calculatePercentage(totalMarks, maxmarks)

function calculateGrade(percentage) {
    let grade = ""
    if(percentage>=90){
        grade = "A"
    }
    else if(percentage >= 65){
        grade = "B"
    }
    else if(percentage >= 40){
        grade = "C"
    }
    else{
        grade = "F"
    }
    return grade
}
const grade = calculateGrade(percentage)

function checkResult(percentage) {
    let result =""
    if(percentage < 40){
        result = "Fail"
    }
    else{
        result = "Pass"
    }
    return result;
}
const result = checkResult(percentage)

console.log(`Student Name: ${studentName}`)
console.log(`Total Marks: ${totalMarks}`)
console.log(`Percentage: ${percentage}%`)
console.log(`Grade: ${grade}`)
console.log(`Result: ${result}`)
