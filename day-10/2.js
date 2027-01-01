// Create a function bankAccount():
// - Start with balance = 1000.
// - Return an object containing three methods:
//   - deposit(amount) — increases balance.
//   - withdraw(amount) — decreases balance if sufficient funds exist.
//   - getBalance() — returns current balance.
// - Keep balance private using closure.

function bankAccount() {
    let balance = 1000

    function deposit(amount) {
        if (amount > 0) {
            balance += amount;
            console.log(`Deposited: ${amount}. New balance: ${balance}`);
        }
    }

    function withdraw(amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            console.log(`Withdrew: ${amount}. New balance: ${balance}`);
        } else {
            console.log("Insufficient funds or invalid amount");
        }
    }

    function getBalance() {
        return balance
    }

    return { deposit, withdraw, getBalance }
}

const myBankAccount = bankAccount()

myBankAccount.deposit(500)
myBankAccount.withdraw(200)
console.log(myBankAccount.getBalance())
