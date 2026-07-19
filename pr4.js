class BankAccount {
constructor(accountHolder, balance) {
this.accountHolder = accountHolder;
this.balance = balance;
}
deposit(amount) {
if (amount <= 0) {
console.log("Deposit amount must be greater than zero.");
return;
}
this.balance += amount;
console.log(
`${amount} deposited successfully. Updated balance: $
{this.balance}`
);
}
withdraw(amount) {
if (amount <= 0) {
console.log("Withdrawal amount must be greater than zero.");
return;
}
if (amount > this.balance) {
console.log("Insufficient balance.");
return;
}
this.balance -= amount;
3
console.log(
`${amount} withdrawn successfully. Updated balance: $
{this.balance}`
);
}
}
const account1 = new BankAccount("Riya", 10000);
console.log(`Account holder: ${account1.accountHolder}`);
console.log(`Initial balance: ${account1.balance}`);
account1.deposit(5000);
account1.withdraw(3000);
account1.withdraw(15000);