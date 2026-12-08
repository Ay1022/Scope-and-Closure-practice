// Task 9: makeAccount (Hard)
// Write a function that keeps the balance private.
//
// - makeAccount(balance) returns an object with deposit(amount), withdraw(amount) and getBalance().
// - withdraw returns false and changes nothing when the balance is too small. Otherwise it subtracts the amount and returns true.
// - Create an account with 100. Deposit 50, then log withdraw(200), getBalance(), withdraw(30) and getBalance().
//
// Expected result:
// false
// 150
// true
// 120

// your code
function makeAccount(balance){
    let amount = balance;
    return {
        deposit: (value) => {
            amount += value;
        },
        withdraw: (value) => {
            if (amount < value) {
                return false;
            } else {
                amount -= value;
                return true;
            }
        },

        getBalance: () => amount
    };
}
const account = makeAccount(100);

account.deposit(50);

console.log(account.withdraw(200));
console.log(account.getBalance());
console.log(account.withdraw(30));
console.log(account.getBalance());
