const students = [
    { name: "Anil", marks: 85 },
    { name: "Rahul", marks: 32 },
    { name: "Priya", marks: 92 },
    { name: "Kumar", marks: 45 },
    { name: "Sneha", marks: 76 }
];

const passedStudents = students.filter(student => student.marks >=40)
const onlyNames = students.filter(student => student.marks >= 40).map(student => student.name)
const totalMarks = students.reduce((sum, num) => {
    return sum + num.marks
}, 0)
const topStudent = students.reduce((highest, current) => 
    current.marks > highest.marks ? current : highest
)
const passedStudent = students.every(student => student.marks >=40) 
const oneStudent = students.some(student => student.marks >90) 

console.log(passedStudents)
console.log(onlyNames)
console.log(totalMarks)
console.log(topStudent)
console.log(passedStudent)
console.log(oneStudent)
