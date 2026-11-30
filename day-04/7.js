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
    const percentage = totalMarks/maxMarks * 100
    return percentage
}

const percent = calculatePercentage(totalMarks, maxmarks)

console.log(`Student Name: ${studentName}`)
console.log(`Total Marks: ${totalMarks}`)
console.log(`percentage: ${percent}%`)
