class BankAccount {
    constructor(
        public accountNumber: number,
        public balance: number
    ) {
        if (!Number.isInteger(accountNumber) || accountNumber <= 0) {
            throw new Error("Account number must be a positive integer.");
        }
        if (!Number.isFinite(balance) || balance < 0) {
            throw new Error("Initial balance cannot be negative.");
        }
    }

    deposit(amount: number): boolean {
        if (!Number.isFinite(amount) || amount <= 0) {
            console.log("Deposit amount must be greater than zero.");
            return false;
        }

        this.balance += amount;
        console.log("Deposited: " + amount);
        console.log("Balance: " + this.balance);
        return true;
    }

    withdraw(amount: number): boolean {
        if (!Number.isFinite(amount) || amount <= 0) {
            console.log("Withdrawal amount must be greater than zero.");
            return false;
        }

        if (amount > this.balance) {
            console.log("Insufficient balance.");
            return false;
        }

        this.balance -= amount;
        console.log("Withdrawn: " + amount);
        console.log("Balance: " + this.balance);
        return true;
    }
}

class SavingsAccount extends BankAccount {
    constructor(
        accountNumber: number,
        balance: number,
        public interestRate: number
    ) {
        super(accountNumber, balance);
        if (!Number.isFinite(interestRate) || interestRate < 0 || interestRate > 100) {
            throw new Error("Interest rate must be between 0 and 100.");
        }
    }

    calculateInterest(): void {
        let interest = this.balance * this.interestRate / 100;
        console.log("Interest: " + interest);
    }
}

class CurrentAccount extends BankAccount {
    constructor(
        accountNumber: number,
        balance: number,
        public overdraftLimit: number
    ) {
        super(accountNumber, balance);
        if (!Number.isFinite(overdraftLimit) || overdraftLimit < 0) {
            throw new Error("Overdraft limit cannot be negative.");
        }
    }

    checkOverdraft(): void {
        console.log("Overdraft Limit: " + this.overdraftLimit);
        console.log("Available Funds: " +
            (this.balance + this.overdraftLimit));
    }
}

const bank = new BankAccount(1001, 10000);
bank.deposit(2000);
bank.withdraw(1000);

const savings = new SavingsAccount(1002, 20000, 5);
savings.deposit(5000);
savings.withdraw(2000);
savings.calculateInterest();

const current = new CurrentAccount(1003, 30000, 10000);
current.deposit(5000);
current.withdraw(10000);
current.checkOverdraft();

export {};