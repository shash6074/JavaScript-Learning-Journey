const studentName = "Alice"
const subMarks = [56, 90, 89]

const totalMarks = subMarks.reduce((sum, num)=>{
    return sum + num
}, 0)

const avg = (totalMarks/subMarks.length).toFixed(2)
console.log(`Student Name: ${studentName}`)
console.log(`Total Marks: ${totalMarks}`)
console.log(`Average Marks: ${avg}`)