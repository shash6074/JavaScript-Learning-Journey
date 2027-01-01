// Create a function counter() that:
// - Has a variable count = 0.
// - Returns an inner function.
// - Increments count every time the inner function is called.
// - Prints the updated count.
// Call it four times.

function counter() {
    let count = 0;

    
    return function(){
        count++
        console.log(count)
    };
}

const increment = counter()

increment()
increment()
increment()
increment()