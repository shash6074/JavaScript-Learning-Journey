// Student Management Systems using Objects (Objects in JavaScripts)

const student = {
    name: "Kumar",
    age: 34,
    department: "Finance",
    marks: {
        science: 89,
        maths: 90,
        english: 56
    },
    address: {
        city: "Bangalore",
        state: "Karnataka"
    }
}


//Display the student's name and department.
console.log(student.name)
console.log(student.department)

//Update the student's age.
student.age = 38

//Add an email property.
student.email = "kumar123@gmail.com"

//Update the marks of one subject.
student.marks.english = 100

//Add a new subject and its marks.
student.marks.hindi = 95

//Add a displayDetails() method that prints the student's name, age and city using this.
student.displayDetails = function() {
    console.log(`My Name is ${this.name}, my age is ${this.age} and i am from ${this.address.city}`)
}

//Call the method.
student.displayDetails()

// student.display = function() {
//     console.log(`${this.name}`)
//     console.log(`${this.age}`)
//     console.log(`${this.department}`)
//     console.log(`${this.marks.science}`)
//     console.log(`${this.marks.maths}`)
//     console.log(`${this.marks.hindi}`)
//     console.log(`${this.marks.english}`)
//     console.log(`${this.address.city}`)
//     console.log(`${this.address.state}`)
// }

// student.display()