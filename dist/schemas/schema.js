export class App {
    constructor() {
        this.stakeholders = new Set();
        this.transactions = new Set();
    }
    addTransaction(transaction) {
        this.transactions.add(transaction);
    }
    updateTransaction(transaction) {
        if (this.transactions.has(transaction)) {
            this.transactions.delete(transaction);
            this.transactions.add(transaction);
        }
    }
    deleteTransaction(transaction) {
        this.transactions.delete(transaction);
    }
    addStakeholder(stakeholder) {
        this.stakeholders.add(stakeholder);
    }
    updateStakeholder(stakeholder) {
        if (this.stakeholders.has(stakeholder)) {
            this.stakeholders.delete(stakeholder);
            this.stakeholders.add(stakeholder);
        }
    }
    deleteStakeholder(stakeholder) {
        this.stakeholders.delete(stakeholder);
    }
}
export class Transaction {
    constructor(date, amount, description, type, stakeholder) {
        this.date = date;
        this.amount = amount;
        this.description = description;
        this.type = type;
        this.stakeholder = stakeholder;
    }
}
export class Stakeholder {
    constructor(name, role) {
        this.name = name;
        this.role = role;
    }
    changeRole(newRole) {
        this.role = newRole;
    }
    updateName(newName) {
        this.name = newName;
    }
}
