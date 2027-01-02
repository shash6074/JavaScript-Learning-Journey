const studentMarks = [80, 90, 70, 60, 100]

function calculateMarks(studentMarks, callback) {
    let total = 0;
    for (let num of studentMarks) {
        total += num;
    }
    return callback(total)
}

function displayTotal(total) {
    return total;
}

function displayAverage(total) {
    return total/studentMarks.length
}


console.log(calculateMarks(studentMarks, displayTotal))
console.log(calculateMarks(studentMarks, displayAverage))
