let balance = 100;
let withdraw = 30;
let accountName = "Ali";

console.log("Account: " + accountName);
console.log("Initial balance: " + balance);

if (withdraw < balance) {
    balance += withdraw;
    console.log("Withdrawal successful!");
} else {
    console.log("Insufficient funds!");
}

console.log("Withdrawal amount: " + withdraw);
console.log("Remaining balance: " + balance);
console.log("Transaction completed.");