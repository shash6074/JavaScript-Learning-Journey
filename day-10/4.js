// Create an object with:
// - A name property.
// - A regular method display().
// - Inside display(), create an arrow function that prints this.name.
// - Call the arrow function from inside display().
// Explain why it works.

const employee = {
    name: "Kumar",
    display: function(){
        const show = () => {
            console.log(this.name)
        }

        return show()
    }
}

employee.display()

// Explain why it works.
// this works because the arrow function show() has not its own "this" it looks up to the outer function that is display()