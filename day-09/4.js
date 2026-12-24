//4. An inner function accessing its outer function's variable (lexical scope).

function outer() {
    const a = 89

    function inner() {
        const b = 90

        console.log(a)
        console.log(b)
    }

    inner()
}

outer()