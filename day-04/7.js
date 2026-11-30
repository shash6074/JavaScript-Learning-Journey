const studentName = "Anil";
const subjects = [85, 78, 92, 65, 80];
const maxMarksPerSubject = 100;

function calculateTotal(subjects){
    let sum = 0
    for (let i = 0; i < subjects.length; i++) {
        sum += subjects[i];  
    }
    return sum
}

const totalMarks = calculateTotal(subjects)

console.log(`Student Name: ${studentName}`)
console.log(`Total Marks: ${totalMarks}`)
