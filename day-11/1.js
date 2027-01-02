function greetUser(callback) {
    console.log("Hello")

    callback()
}

function sayGoodBye() {
    console.log("Good Bye!...")
}

greetUser(sayGoodBye)