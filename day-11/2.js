function operation(num, callback) {
    return callback(num)
}

function square(num) {
    return num * num
}

function cube(num) {
    return num * num * num
}

function double(num) {
    return num + num
}

console.log(operation(5, square))
console.log(operation(5, cube))
console.log(operation(5, double))