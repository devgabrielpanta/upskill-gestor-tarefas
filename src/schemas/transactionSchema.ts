import { StakeholderType } from "./stakeholderSchema";

export interface TransactionType {
  id: string;
  date: Date;
  amount: number;
  description: string;
  type: "income" | "expense";
  stakeholder: StakeholderType;
}

export class TransactionList {
  transactions: Transaction[] = [];
  table: HTMLTableElement = document.getElementById(
    "taskTable"
  ) as HTMLTableElement;

  addTransaction(transaction: TransactionType): void {
    const newTransaction = new Transaction(
      transaction.date,
      transaction.amount,
      transaction.description,
      transaction.type,
      transaction.stakeholder
    );

    this.transactions.push(newTransaction);
    this.appendTransaction(newTransaction);
  }

  appendTransaction(transaction: Transaction): void {
    this.table.tBodies[0].appendChild(transaction.transactionRow);
  }
}

export class Transaction implements TransactionType {
  id: string;
  date: Date;
  amount: number;
  description: string;
  type: "income" | "expense";
  stakeholder: StakeholderType;
  transactionRow: HTMLTableRowElement;

  constructor(
    date: Date,
    amount: number,
    description: string,
    type: "income" | "expense",
    stakeholder: StakeholderType
  ) {
    this.date = date;
    this.amount = amount;
    this.description = description;
    this.type = type;
    this.stakeholder = stakeholder;
    this.transactionRow = this.createTransactionElement();
    this.id = new Date().getTime().toString();
  }

  createTransactionElement(): HTMLTableRowElement {
    const tr = document.createElement("tr");

    const date = document.createElement("td");
    date.textContent = this.date.toLocaleDateString();

    const description = document.createElement("td");
    description.textContent = this.description;

    const stakeholder = document.createElement("td");
    stakeholder.textContent = this.stakeholder.name;

    tr.appendChild(date);
    tr.appendChild(stakeholder);
    tr.appendChild(description);

    const income = document.createElement("td");
    income.textContent = "-";

    const expense = document.createElement("td");
    expense.textContent = "-";

    if (this.type === "income") {
      income.textContent = this.amount.toFixed(2);
      income.className = "text-green-600";
    } else {
      expense.textContent = (-this.amount).toFixed(2);
      expense.className = "text-red-600";
    }

    tr.appendChild(income);
    tr.appendChild(expense);

    return tr;
  }
}
