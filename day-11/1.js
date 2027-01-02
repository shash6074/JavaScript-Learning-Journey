function greetUser(callback) {
    console.log("Hello, Kumar!" )

    callback()
}

function showMessage() {
    console.log("Have a great day!")
}

greetUser(showMessage)