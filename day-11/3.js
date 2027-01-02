const studentMarks = [80, 90, 70, 60, 100]

function calculateMarks(studentMarks, callback) {

    return callback(studentMarks)
}

function displayTotal(studentMarks) {
    let total = 0;
    for (let num of studentMarks) {
        total += num;
    }
    return total;
}

function displayAverage(studentMarks) {
    const total = displayTotal(studentMarks);
    return total/studentMarks.length
}


console.log(calculateMarks(studentMarks, displayTotal))
console.log(calculateMarks(studentMarks, displayAverage))
