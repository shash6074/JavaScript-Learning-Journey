//Employee Management System

const employee = {
    name: "Rahul",
    age: 25,
    salary: 40000,
    department: "IT",
    address: {
        city: "Bengaluru",
        state: "Karnataka"
    }
}


//1. Use Object.keys() to get all employee property names.
console.log(Object.keys(employee))

//2. Use Object.values() to get all employee property values.
console.log(Object.values(employee))

//3. Use Object.entries() to get all key-value pairs.
console.log(Object.entries(employee))

//4. Use destructuring to extract name, age and salary.
//5. Rename name to employeeName during destructuring.
const { name: employeeName, age, salary} = employee
console.log(employeeName)
console.log(age)
console.log(salary)

//6. Use spread to create a new employee object with salary updated to 50000 and a new property experience: 3.
const updatedEmployee = {
    ...employee,
    salary: 50000,
    experience: 3
}
console.log(updatedEmployee)

//7. Use rest to extract employeeName and collect all remaining properties into otherDetails.
const { employeeName: empName, ...otherDetails} = updatedEmployee
console.log(updatedEmployee.empName)
console.log(otherDetails)

//8. Use optional chaining to access employee.address.city and employee.contact?.phone.
console.log(employee.address?.city)
console.log(employee.contact?.phone)