    // Bank Transaction Simulator using Promises

function checkBalance(balance, amount) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (balance >= amount) {
                resolve('Balance sufficient');
            } else {
                reject('Insufficient funds');
            }
        }, 500);
    });
}

function deductAmount(balance, amount) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (amount > 0) {
                resolve(balance - amount);
            } else {
                reject('Invalid amount');
            }
        }, 500);
    });
}

function confirmTransaction(newBalance) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (typeof newBalance === 'number') {
                resolve('Transaction complete');
            } else {
                reject('Transaction failed');
            }
        }, 500);
    });
}

// Simulator function
function transferMoney(balance, amount) {
    return checkBalance(balance, amount)
        .then(() => deductAmount(balance, amount))
        .then(newBalance => confirmTransaction(newBalance))
        .catch(error => Promise.reject(error));
}

// Example usage:
const balance = 1000;
const amount = 500;

transferMoney(balance, amount)
    .then(result => console.log(result))
    .catch(error => console.error(error));

// Try with insufficient funds:
// transferMoney(100, 200)
//     .then(result => console.log(result))
//     .catch(error => console.error(error));
