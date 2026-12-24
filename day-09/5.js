//5. Variable shadowing using the same variable name in global and function scopes.

var name = "G Rahul"

function displayName() {
    var name = "L Rahul"
    console.log(name)
}

displayName()
console.log(name)